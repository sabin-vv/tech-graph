import { z } from "zod"

import type { AuthValidationMessages } from "./auth.validation.types"

const emailSchema = (message: string) => {
  return z.string().trim().toLowerCase().pipe(z.email(message))
}

const passwordSchema = (messages: {
  required: string
  min: string
  lowercase: string
  uppercase: string
  number: string
}) => {
  return z
    .string()
    .min(1, messages.required)
    .min(8, messages.min)
    .regex(/[a-z]/, messages.lowercase)
    .regex(/[A-Z]/, messages.uppercase)
    .regex(/[0-9]/, messages.number)
}

export const createChangePasswordSchema = (
  messages: Pick<
    AuthValidationMessages,
    "currentPassword" | "password" | "confirmPassword"
  >,
) =>
  z
    .object({
      currentPassword: z.string().min(1, messages.currentPassword.required),
      newPassword: passwordSchema(messages.password),
      confirmPassword: z.string().min(1, messages.confirmPassword.required),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: messages.confirmPassword.mismatch,
      path: ["confirmPassword"],
    })

const nameSchema = (messages: {
  min: string
  max: string
  lettersOnly: string
}) => {
  return z
    .string()
    .min(3, messages.min)
    .max(100, messages.max)
    .regex(/^[a-zA-Z\s]+$/, messages.lettersOnly)
}

const createSkillSchema = (messages: AuthValidationMessages["skills"]) =>
  z.string().trim().min(1, messages.empty).max(30, messages.maxLength)

export const createLoginSchema = (
  messages: Pick<AuthValidationMessages, "email" | "password">,
) => {
  return z.object({
    email: emailSchema(messages.email.invalid),
    password: z.string().min(1, messages.password.required),
  })
}

export const createSignupSchema = (
  messages: Pick<
    AuthValidationMessages,
    "name" | "email" | "password" | "confirmPassword"
  >,
) => {
  return z
    .object({
      name: nameSchema(messages.name),
      email: emailSchema(messages.email.invalid),
      password: passwordSchema(messages.password),
      confirmPassword: z.string().min(1, messages.confirmPassword.required),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: messages.confirmPassword.mismatch,
      path: ["confirmPassword"],
    })
}

export const createSkillsSchema = (
  messages: Pick<AuthValidationMessages, "skills">,
) =>
  z
    .array(createSkillSchema(messages.skills))
    .max(10, messages.skills.maxCount)
    .refine(
      (skills) =>
        new Set(skills.map((value) => value.toLocaleLowerCase())).size ===
        skills.length,
      { message: messages.skills.duplicate },
    )

export const createUpdateProfileSchema = (
  messages: Pick<
    AuthValidationMessages,
    "name" | "email" | "skills" | "profile"
  >,
) =>
  z.object({
    name: nameSchema(messages.name),
    email: emailSchema(messages.email.invalid),
    jobTitle: z
      .string()
      .trim()
      .max(100, messages.profile.jobTitleMaxLength)
      .optional(),
    location: z
      .string()
      .trim()
      .max(100, messages.profile.locationMaxLength)
      .optional(),
    bio: z
      .string()
      .trim()
      .max(500, messages.profile.bioMaxLength)
      .optional(),
    skills: createSkillsSchema(messages),
  })

export type LoginData = z.infer<ReturnType<typeof createLoginSchema>>
export type SignupData = z.infer<ReturnType<typeof createSignupSchema>>
export type ChangePasswordData = z.infer<
  ReturnType<typeof createChangePasswordSchema>
>
export type UpdateProfileData = z.infer<
  ReturnType<typeof createUpdateProfileSchema>
>
