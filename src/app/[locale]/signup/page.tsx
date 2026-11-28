"use client"

import { useMutation } from "@apollo/client/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { AuthMarketingSection } from "@/components/auth/AuthMarketingSection"
import GuestOnly from "@/components/auth/GuestOnly"
import OtpVerifyModal from "@/components/auth/OtpVerifyModal"
import SigninWithGithub from "@/components/auth/SigninWithGithub"
import SigninWithGoogle from "@/components/auth/SigninWithGoogle"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import LocaleSwitcher from "@/components/ui/LocaleSwitcher"
import Password from "@/components/ui/Password"
import {
  CREATE_SIGNUP_OTP,
  SIGNUP,
  VERIFY_SIGNUP_OTP,
} from "@/graphql/auth/mutations"
import { useRouter } from "@/i18n/navigation"
import { AppError } from "@/lib/error"
import { getAuthValidationMessages } from "@/lib/validationMessages"
import { createSignupSchema, SignupData } from "@/schemas/auth.schema"

const SignupPage = () => {
  const t = useTranslations("auth.signup")
  const auth = useTranslations("auth")
  const validate = useTranslations("validation")
  const validationMessages = getAuthValidationMessages(validate)

  const signupSchema = createSignupSchema(validationMessages)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
  })

  const [signupError, setSignupError] = useState<string | null>(null)
  const [otpError, setOtpError] = useState<string | null>(null)
  const [otpOpen, setOtpOpen] = useState(false)
  const [challengeId, setChallengeId] = useState<string | null>(null)
  const [pendingSignup, setPendingSignup] = useState<SignupData | null>(null)
  const router = useRouter()

  const [signup, { loading: signupLoading }] = useMutation(SIGNUP)
  const [createSignupOtp, { loading: createOtpLoading }] =
    useMutation(CREATE_SIGNUP_OTP)
  const [verifySignupOtp, { loading: verifyOtpLoading }] =
    useMutation(VERIFY_SIGNUP_OTP)

  const onSubmit = async (formData: SignupData) => {
    setSignupError(null)
    setOtpError(null)

    try {
      const { data } = await createSignupOtp({
        variables: {
          email: formData.email,
        },
      })

      const nextChallengeId = data?.createSignupOtp.challengeId
      if (!nextChallengeId) {
        setSignupError(auth("messages.otpSendFailed"))
        return
      }

      setPendingSignup(formData)
      setChallengeId(nextChallengeId)
      toast.success(auth("messages.otpSent"))
      setOtpOpen(true)
    } catch (error) {
      setSignupError(AppError(error).message)
    }
  }

  const handleVerifyOtp = async (otp: string) => {
    if (!pendingSignup || !challengeId) return

    setOtpError(null)
    try {
      const { data: verificationData } = await verifySignupOtp({
        variables: {
          email: pendingSignup.email,
          challengeId,
          otp,
        },
      })

      const verificationToken =
        verificationData?.verifySignupOtp.verificationToken
      if (!verificationToken) {
        setOtpError(auth("messages.emailVerifyFailed"))
        return
      }

      const { confirmPassword: _confirmPassword, ...input } = pendingSignup
      const { data: signupData } = await signup({
        variables: { input, verificationToken },
      })

      if (!signupData?.signup.token) {
        setOtpError(auth("messages.signupFailed"))
        return
      }

      setOtpOpen(false)
      setPendingSignup(null)
      setChallengeId(null)
      toast.success(auth("messages.accountCreated"))
      router.replace("/login")
    } catch (error) {
      setOtpError(AppError(error).message)
    }
  }

  const handleResendOtp = async () => {
    if (!pendingSignup) return

    try {
      const { data } = await createSignupOtp({
        variables: { email: pendingSignup.email },
      })
      const nextChallengeId = data?.createSignupOtp.challengeId
      if (!nextChallengeId) {
        throw new Error(auth("messages.otpSendFailed"))
      }
      setChallengeId(nextChallengeId)
      toast.success(auth("messages.otpResent"))
    } catch (error) {
      setOtpError(AppError(error).message)
    }
  }

  const handleChangeEmail = () => {
    setOtpOpen(false)
    setPendingSignup(null)
    setChallengeId(null)
    setOtpError(null)
  }

  return (
    <GuestOnly>
      <LocaleSwitcher />
      <main className="techgraph-stage-bg h-dvh w-full overflow-y-auto">
        <div className="mx-auto grid min-h-full w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14 lg:px-10">
          <AuthMarketingSection />
          <div className="border-border m-4 space-y-6 rounded-md border p-4 shadow-black/20">
            <div className="text-center">
              <h2 className="font-[Space_Grotesk] text-2xl font-semibold">
                {t("title")}
              </h2>
              <span className="text-text-secondary text-sm">
                {t("subtitle")}
              </span>
            </div>

            {signupError && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                {signupError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <Input
                label={t("name")}
                placeholder={auth("placeholders.name")}
                {...register("name")}
                error={errors.name && errors.name.message}
              />
              <Input
                label={t("email")}
                placeholder={auth("placeholders.email")}
                type="email"
                {...register("email")}
                error={errors.email && errors.email.message}
              />
              <Password
                label={t("password")}
                placeholder={auth("placeholders.password")}
                {...register("password")}
                error={errors.password && errors.password.message}
              />
              <Password
                label={t("confirmPassword")}
                placeholder={auth("placeholders.confirmPassword")}
                {...register("confirmPassword")}
                error={errors.confirmPassword && errors.confirmPassword.message}
              />

              <Button
                className="w-full gap-2"
                type="submit"
                loading={createOtpLoading}
              >
                {t("submit")}
                <ArrowRight size={16} />
              </Button>
            </form>

            <div className="flex items-center gap-2">
              <span className="border-border w-full border" />
              <span className="text-text-muted text-sm">
                {auth("common.or")}
              </span>
              <span className="border-border w-full border" />
            </div>

            <div className="space-y-2">
              <SigninWithGithub className="w-full" />
              <SigninWithGoogle className="w-full" />
            </div>

            <div className="text-center text-sm">
              <span>{t("hasAccount")} </span>
              <span
                className="cursor-pointer text-blue-400"
                onClick={() => router.replace("/login")}
              >
                {t("login")}
              </span>
            </div>
          </div>
        </div>
        <OtpVerifyModal
          email={pendingSignup?.email ?? ""}
          open={otpOpen}
          onClose={() => setOtpOpen(false)}
          onVerify={handleVerifyOtp}
          onResend={handleResendOtp}
          onChangeEmail={handleChangeEmail}
          error={otpError}
          loading={verifyOtpLoading || signupLoading}
        />
      </main>
    </GuestOnly>
  )
}
export default SignupPage
