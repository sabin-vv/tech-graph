import {
  CombinedGraphQLErrors,
  CombinedProtocolErrors,
  LocalStateError,
  ServerError,
  ServerParseError,
  UnconventionalError,
} from "@apollo/client/errors"

export type ErrorType = "auth" | "network" | "validation" | "server" | "unknown"

export interface NormalizedAppError {
  message: string
  type: ErrorType
  statusCode?: number
  isRetryable: boolean
}

interface GraphQLFormattedErrorLike {
  message?: unknown
  extensions?: Record<string, unknown>
}

const FALLBACK_MESSAGE = "An unexpected error occurred."
const NETWORK_MESSAGE =
  "Unable to connect to the server. Please check your internet connection."
const PARSE_MESSAGE =
  "The server returned an invalid response. Please try again."

const AUTH_CODES = new Set(["UNAUTHENTICATED"])
const ACCESS_DENIED_CODES = new Set(["FORBIDDEN"])
const VALIDATION_CODES = new Set([
  "BAD_USER_INPUT",
  "GRAPHQL_VALIDATION_FAILED",
])

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function getString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null
}

function getStatusCode(value: unknown): number | undefined {
  if (!isRecord(value)) return undefined

  const directStatus = value.statusCode ?? value.status
  if (typeof directStatus === "number") return directStatus
  if (typeof directStatus === "string" && /^\d+$/.test(directStatus)) {
    return Number(directStatus)
  }

  const response = value.response
  if (isRecord(response) && typeof response.status === "number") {
    return response.status
  }

  return undefined
}

function getExtensionStatusCode(
  extensions: Record<string, unknown> | undefined,
): number | undefined {
  if (!extensions) return undefined

  const directStatus = getStatusCode(extensions)
  if (directStatus !== undefined) return directStatus

  const http = extensions.http
  return isRecord(http) ? getStatusCode(http) : undefined
}

function getExtensionCode(
  extensions: Record<string, unknown> | undefined,
): string {
  return getString(extensions?.code)?.toUpperCase() ?? ""
}

function isAuthMessage(message: string): boolean {
  const lower = message.toLowerCase()
  return (
    lower.includes("authentication required") ||
    lower.includes("unauthenticated") ||
    lower.includes("invalid token") ||
    lower.includes("session has expired")
  )
}

function isValidationMessage(message: string): boolean {
  const lower = message.toLowerCase()
  return (
    lower.includes("required") ||
    lower.includes("already registered") ||
    lower.includes("cannot be empty") ||
    lower.includes("must contain") ||
    lower.includes("should have") ||
    /\binvalid (?!token|credentials)/.test(lower)
  )
}

function isNetworkMessage(message: string): boolean {
  const lower = message.toLowerCase()
  return (
    lower.includes("failed to fetch") ||
    lower.includes("network error") ||
    lower.includes("network request") ||
    lower.includes("timeout") ||
    lower.includes("connection refused") ||
    lower.includes("offline")
  )
}

function extractGraphQLErrors(
  error: unknown,
): ReadonlyArray<GraphQLFormattedErrorLike> {
  if (UnconventionalError.is(error)) return extractGraphQLErrors(error.cause)

  if (CombinedGraphQLErrors.is(error) || CombinedProtocolErrors.is(error)) {
    return error.errors
  }

  return []
}

function extractGraphQLErrorMessages(
  errors: ReadonlyArray<GraphQLFormattedErrorLike>,
): string[] {
  return errors
    .map((item) => getString(item.message))
    .filter((message): message is string => message !== null)
}

function getErrorStatusCode(error: unknown): number | undefined {
  if (UnconventionalError.is(error)) return getErrorStatusCode(error.cause)

  if (ServerError.is(error) || ServerParseError.is(error))
    return error.statusCode

  for (const graphQLError of extractGraphQLErrors(error)) {
    const statusCode = getExtensionStatusCode(graphQLError.extensions)
    if (statusCode !== undefined) return statusCode
  }

  return getStatusCode(error)
}

function getErrorCodes(error: unknown): Set<string> {
  if (UnconventionalError.is(error)) return getErrorCodes(error.cause)

  return new Set(
    extractGraphQLErrors(error)
      .map((item) => getExtensionCode(item.extensions))
      .filter(Boolean),
  )
}

function getErrorMessageForStatus(statusCode: number): string {
  switch (statusCode) {
    case 401:
      return "Your session has expired. Please sign in again."
    case 403:
      return "You do not have permission to perform this action."
    case 429:
      return "Too many requests. Please wait and try again."
    default:
      if (statusCode >= 500 && statusCode <= 599) {
        return "The server is temporarily unavailable. Please try again."
      }
      if (statusCode >= 400 && statusCode <= 499) {
        return "The request was rejected. Please check your input and try again."
      }
      return NETWORK_MESSAGE
  }
}

export function isRetryableStatus(statusCode?: number): boolean {
  return (
    statusCode === 408 ||
    statusCode === 429 ||
    (statusCode !== undefined && statusCode >= 500 && statusCode <= 599)
  )
}

function classifyType(
  message: string,
  statusCode: number | undefined,
  codes: Set<string>,
  isGraphQLError = false,
): ErrorType {
  if (statusCode === 401 || codesHasAny(codes, AUTH_CODES)) return "auth"
  if (statusCode === 403 || codesHasAny(codes, ACCESS_DENIED_CODES))
    return "auth"
  if (codesHasAny(codes, VALIDATION_CODES)) {
    return "validation"
  }
  if (codes.has("INTERNAL_SERVER_ERROR")) return "server"
  if (statusCode === 408) return "network"
  if (statusCode === 400 || statusCode === 422) {
    return "validation"
  }
  if (statusCode === 429) return "server"
  if (statusCode !== undefined && statusCode >= 500) return "server"
  if (isAuthMessage(message)) return "auth"
  if (isValidationMessage(message)) return "validation"
  if (isNetworkMessage(message)) return "network"
  return isGraphQLError ? "server" : "unknown"
}

function codesHasAny(codes: Set<string>, expected: Set<string>): boolean {
  for (const code of expected) {
    if (codes.has(code)) return true
  }
  return false
}

function extractErrorMessage(error: unknown): string {
  if (error === null || error === undefined) return FALLBACK_MESSAGE

  const directMessage = getString(error)
  if (directMessage) return directMessage

  if (ServerError.is(error)) return getErrorMessageForStatus(error.statusCode)
  if (ServerParseError.is(error)) return PARSE_MESSAGE
  if (LocalStateError.is(error))
    return getString(error.message) ?? FALLBACK_MESSAGE

  const messages = extractGraphQLErrorMessages(extractGraphQLErrors(error))
  if (messages.length) return messages.join("\n")

  if (UnconventionalError.is(error)) return extractErrorMessage(error.cause)
  if (error instanceof Error)
    return getString(error.message) ?? FALLBACK_MESSAGE
  if (isRecord(error)) return getString(error.message) ?? FALLBACK_MESSAGE

  return FALLBACK_MESSAGE
}

export function normalizeError(error: unknown): NormalizedAppError {
  const message = extractErrorMessage(error)
  const statusCode = getErrorStatusCode(error)
  const codes = getErrorCodes(error)

  if (UnconventionalError.is(error)) {
    const normalizedCause = normalizeError(error.cause)
    return { ...normalizedCause, message }
  }

  if (LocalStateError.is(error)) {
    return { message, type: "unknown", isRetryable: false }
  }

  if (CombinedProtocolErrors.is(error)) {
    return {
      message,
      type: "network",
      statusCode,
      isRetryable: statusCode !== undefined && isRetryableStatus(statusCode),
    }
  }

  if (ServerError.is(error)) {
    const type = classifyType(message, statusCode, new Set())
    return {
      message,
      type,
      statusCode,
      isRetryable: isRetryableStatus(statusCode),
    }
  }

  if (ServerParseError.is(error)) {
    return {
      message,
      type: "network",
      statusCode,
      isRetryable: isRetryableStatus(statusCode),
    }
  }

  if (CombinedGraphQLErrors.is(error)) {
    const type = classifyType(message, statusCode, codes, true)
    return {
      message,
      type,
      statusCode,
      isRetryable:
        type === "server" &&
        (codes.has("INTERNAL_SERVER_ERROR") || isRetryableStatus(statusCode)),
    }
  }

  if (error instanceof Error || isRecord(error) || typeof error === "string") {
    const type = classifyType(message, statusCode, codes)
    return {
      message,
      type,
      statusCode,
      isRetryable:
        type === "network" &&
        (statusCode === undefined || isRetryableStatus(statusCode)),
    }
  }

  return { message, type: "unknown", statusCode, isRetryable: false }
}

export function AppError(error: unknown): string {
  return normalizeError(error).message
}

export function isAuthenticationError(error: unknown): boolean {
  const statusCode = getErrorStatusCode(error)
  if (statusCode === 401 || getErrorCodes(error).has("UNAUTHENTICATED")) {
    return true
  }

  if (isRecord(error)) {
    const message = getString(error.message)
    return message ? isAuthMessage(message) : false
  }

  return false
}
