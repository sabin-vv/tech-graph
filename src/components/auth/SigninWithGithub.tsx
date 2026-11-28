import { useTranslations } from "next-intl"
import { IoLogoGithub } from "react-icons/io"

import Button from "../ui/Button"

interface SigninWithGithubProps {
  className?: string
}

const SigninWithGithub = ({ className }: SigninWithGithubProps) => {
  const t = useTranslations("auth.social")

  return (
    <Button variant="outline" className={`${className} gap-2`}>
      <IoLogoGithub size={20} /> {t("github")}
    </Button>
  )
}
export default SigninWithGithub
