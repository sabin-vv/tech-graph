"use client"

import { Pen } from "lucide-react"
import { SubmitEvent, useEffect, useRef, useState } from "react"

import Button from "../ui/Button"
import Modal from "../ui/Modal"

const OTP_LENGTH = 6
const RESEND_DELAY_SECONDS = 30

interface OtpVerifyModalProps {
  email: string
  open: boolean
  onClose: () => void
  onVerify: (otp: string) => Promise<void> | void
  onResend: () => Promise<void> | void
  onChangeEmail?: () => void
  error?: string | null
  loading?: boolean
}

const emptyOtp = () => Array.from({ length: OTP_LENGTH }, () => "")

const OtpVerifyModal = ({
  email,
  open,
  onClose,
  onVerify,
  onResend,
  onChangeEmail,
  error,
  loading = false,
}: OtpVerifyModalProps) => {
  const [otp, setOtp] = useState<string[]>(emptyOtp)
  const [otpCounter, setOtpCounter] = useState(RESEND_DELAY_SECONDS)
  const [resending, setResending] = useState(false)
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  useEffect(() => {
    if (!open) return

    inputRefs.current[0]?.focus()
  }, [open, email])

  useEffect(() => {
    if (!open || otpCounter <= 0) return

    const timer = window.setInterval(() => {
      setOtpCounter((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [open, otpCounter])

  const focusInput = (index: number) => {
    inputRefs.current[index]?.focus()
  }

  const updateOtp = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1)

    setOtp((current) => {
      const next = [...current]
      next[index] = digit
      return next
    })

    if (digit && index < OTP_LENGTH - 1) focusInput(index + 1)
  }

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace") {
      event.preventDefault()

      if (otp[index]) {
        setOtp((current) => {
          const next = [...current]
          next[index] = ""
          return next
        })
        return
      }

      if (index > 0) {
        setOtp((current) => {
          const next = [...current]
          next[index - 1] = ""
          return next
        })
        focusInput(index - 1)
      }
      return
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault()
      focusInput(index - 1)
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault()
      focusInput(index + 1)
    }
  }

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault()
    const pastedOtp = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH)

    if (!pastedOtp) return

    const next = emptyOtp()
    pastedOtp.split("").forEach((digit, index) => {
      next[index] = digit
    })
    setOtp(next)
    focusInput(Math.min(pastedOtp.length, OTP_LENGTH - 1))
  }

  const handleVerify = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = otp.join("")
    if (value.length !== OTP_LENGTH || loading) return
    await onVerify(value)
  }

  const handleClose = () => {
    setOtp(emptyOtp())
    setOtpCounter(RESEND_DELAY_SECONDS)
    onClose()
  }

  const handleResend = async () => {
    if (otpCounter > 0 || resending) return

    setResending(true)
    try {
      await onResend()
      setOtp(emptyOtp())
      setOtpCounter(RESEND_DELAY_SECONDS)
      focusInput(0)
    } finally {
      setResending(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Verify your email"
      description={`Enter the six-digit code sent to ${email}`}
      footer={
        <Button
          type="submit"
          form="otp-verification-form"
          className="w-full"
          loading={loading}
          disabled={otp.join("").length !== OTP_LENGTH}
        >
          Verify email
        </Button>
      }
    >
      <form
        id="otp-verification-form"
        onSubmit={(event) => void handleVerify(event)}
        className="space-y-5"
      >
        {error && (
          <p
            role="alert"
            className="rounded-md bg-red-500/10 p-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <div
          className="flex justify-center gap-2"
          aria-label="Email verification code"
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputRefs.current[index] = element
              }}
              value={digit}
              onChange={(event) => updateOtp(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={index === 0 ? handlePaste : undefined}
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              autoComplete={index === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${index + 1}`}
              className="border-border bg-surface-elevated text-foreground focus:border-primary focus:ring-primary/40 h-12 w-10 rounded-md border text-center text-lg outline-none focus:ring-2"
            />
          ))}
        </div>

        {onChangeEmail && (
          <button
            type="button"
            onClick={onChangeEmail}
            className="text-text-secondary mx-auto flex items-center gap-2"
          >
            Change email
            <span className="text-primary flex cursor-pointer items-center gap-1 text-sm hover:underline">
              {email}
              <Pen size={14} aria-hidden="true" />
            </span>
          </button>
        )}

        <div className="text-text-secondary text-center text-sm">
          <span>Didn&apos;t receive your code? </span>
          {otpCounter > 0 ? (
            <span>Resend in {otpCounter}s</span>
          ) : (
            <button
              type="button"
              onClick={() => void handleResend()}
              disabled={resending}
              className="text-primary hover:underline disabled:opacity-50"
            >
              {resending ? "Resending..." : "Resend now"}
            </button>
          )}
        </div>
      </form>
    </Modal>
  )
}

export default OtpVerifyModal
