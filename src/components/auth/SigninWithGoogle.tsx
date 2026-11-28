import { useTranslations } from "next-intl"
import { FcGoogle } from "react-icons/fc"

import Button from "../ui/Button"

interface SigninWithGoogleProps {
  className?: string
}

const SigninWithGoogle = ({ className }: SigninWithGoogleProps) => {
  const t = useTranslations("auth.social")

  return (
    <Button variant="outline" className={`${className} gap-x-2`}>
      <FcGoogle size={20} /> {t("google")}
    </Button>
  )
}
export default SigninWithGoogle
