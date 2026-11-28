import { useTranslations } from "next-intl"

import type { AuthValidationMessages } from "@/schemas/auth.validation.types"

type ValidationTranslation = ReturnType<typeof useTranslations<"validation">>

export const getAuthValidationMessages = (
  t: ValidationTranslation,
): AuthValidationMessages => ({
  currentPassword: {
    required: t("currentPassword.required"),
  },
  email: {
    invalid: t("email.invalid"),
  },
  password: {
    required: t("password.required"),
    requirements: t("password.requirements"),
    min: t("password.min"),
    lowercase: t("password.lowercase"),
    uppercase: t("password.uppercase"),
    number: t("password.number"),
  },
  confirmPassword: {
    required: t("confirmPassword.required"),
    mismatch: t("confirmPassword.mismatch"),
  },
  name: {
    min: t("name.min"),
    max: t("name.max"),
    lettersOnly: t("name.lettersOnly"),
  },
  skills: {
    empty: t("skills.empty"),
    maxLength: t("skills.maxLength", { max: 30 }),
    maxCount: t("skills.maxCount", { max: 10 }),
    duplicate: t("skills.duplicate"),
    alreadyExists: t("skills.alreadyExists"),
    invalid: t("skills.invalid"),
  },
  profile: {
    jobTitleMaxLength: t("profile.jobTitleMaxLength", { max: 100 }),
    locationMaxLength: t("profile.locationMaxLength", { max: 100 }),
    bioMaxLength: t("profile.bioMaxLength", { max: 500 }),
  },
})
