import { useLocale, useTranslations } from "next-intl"
import { FcGoogle } from "react-icons/fc"
import { IoLogoGithub } from "react-icons/io"
import { toast } from "sonner"

import { env } from "@/config/env"
import { authClient } from "@/lib/authClient"

import Button from "../ui/Button"

const SocialLogin = () => {
  const t = useTranslations("auth.social")
  const locale = useLocale()

  const appURL = env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "")
  const callbackURL =
    locale === "en"
      ? `${appURL}/dashboard`
      : `${appURL}/${locale}/dashboard`

  const handleGoogleAuth = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: callbackURL,
    })
    if (error) {
      toast.error(error.message)
    }
  }

  const handleGithubAuth = async () => {
    const { error } = await authClient.signIn.social({
      provider: "github",
      callbackURL: callbackURL,
    })
    if (error) {
      toast.error(error.message)
    }
  }

  return (
    <>
      <Button
        variant="outline"
        className="w-full gap-x-2"
        onClick={handleGoogleAuth}
      >
        <FcGoogle size={20} /> {t("google")}
      </Button>
      <Button
        variant="outline"
        className="w-full gap-2"
        onClick={handleGithubAuth}
      >
        <IoLogoGithub size={20} /> {t("github")}
      </Button>
    </>
  )
}
export default SocialLogin
