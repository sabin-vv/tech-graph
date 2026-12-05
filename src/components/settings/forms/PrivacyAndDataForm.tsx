"use client"

import { useMutation, useQuery } from "@apollo/client/react"
import { useTranslations } from "next-intl"
import type { SubmitEvent } from "react"
import { useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Modal from "@/components/ui/Modal"
import Password from "@/components/ui/Password"
import { SETTINGS_MESSAGE } from "@/constants/settingsMessage"
import { CHANGE_PASSWORD } from "@/graphql/auth/mutations"
import { ACCOUNT_PASSWORD_STATUS } from "@/graphql/auth/queries"
import { AppError } from "@/lib/error"
import { getAuthValidationMessages } from "@/lib/validationMessages"
import { createChangePasswordSchema } from "@/schemas/auth.schema"

type PasswordFormValues = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

const EMPTY_PASSWORD_FORM: PasswordFormValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
}

const PrivacyAndDataForm = () => {
  const { data: passwordStatusData } = useQuery(ACCOUNT_PASSWORD_STATUS)
  const t = useTranslations("settings.privacy")
  const validation = useTranslations("validation")
  const validationMessages = getAuthValidationMessages(validation)
  const changePasswordSchema = createChangePasswordSchema(validationMessages)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
  const [changePassword, { loading: savingPassword }] =
    useMutation(CHANGE_PASSWORD)
  const [passwordValues, setPasswordValues] =
    useState<PasswordFormValues>(EMPTY_PASSWORD_FORM)
  const [passwordErrors, setPasswordErrors] = useState<
    Partial<Record<keyof PasswordFormValues, string>>
  >({})
  const [passwordError, setPasswordError] = useState("")
  const [passwordChanged, setPasswordChanged] = useState(false)

  const closePasswordModal = () => {
    setIsPasswordModalOpen(false)
    setPasswordValues(EMPTY_PASSWORD_FORM)
    setPasswordErrors({})
    setPasswordError("")
    setPasswordChanged(false)
  }

  const handlePasswordChange = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPasswordError("")

    const parsed = changePasswordSchema.safeParse(passwordValues)
    if (!parsed.success) {
      setPasswordErrors(
        parsed.error.issues.reduce<
          Partial<Record<keyof PasswordFormValues, string>>
        >((errors, issue) => {
          const field = issue.path[0]
          if (
            (field === "currentPassword" ||
              field === "newPassword" ||
              field === "confirmPassword") &&
            !errors[field]
          ) {
            errors[field] = issue.message
          }
          return errors
        }, {}),
      )
      return
    }

    setPasswordErrors({})
    try {
      await changePassword({
        variables: {
          currentPassword: parsed.data.currentPassword,
          newPassword: parsed.data.newPassword,
        },
      })
      setPasswordChanged(true)
      setPasswordValues(EMPTY_PASSWORD_FORM)
      toast.success(SETTINGS_MESSAGE.PASSWORD_UPDATED)
    } catch (error) {
      const message = AppError(error).message
      setPasswordError(message)
      toast.error(message)
    }
  }

  return (
    <section className="border-border bg-surface rounded-xl border p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">{t("title")}</h2>
        <p className="text-text-secondary mt-1 text-sm">
          {t("description")}
        </p>
      </div>

      <div className="space-y-3">
        {passwordStatusData?.me?.hasPassword !== false ? (
          <div className="border-border flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-medium">{t("changePassword")}</h3>
              <p className="text-text-secondary mt-1 text-sm">
                {t("passwordDescription")}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setPasswordChanged(false)
                setIsPasswordModalOpen(true)
              }}
            >
              {t("changePassword")}
            </Button>
          </div>
        ) : (
          <div className="border-border rounded-lg border p-4">
            <h3 className="text-sm font-medium">{t("changePassword")}</h3>
            <p className="text-text-secondary mt-1 text-sm">
              Your account uses Google Sign-In. Password changes are managed by Google.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3 rounded-lg border border-red-500/30 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-medium">
              {t("deleteAccount")}
              <span className="text-danger ml-2 rounded-md border-2 p-1 text-[12px]">
                {t("dangerZone")}
              </span>
            </h3>

            <p className="text-text-secondary mt-1 text-sm">
              {t("deleteDescription")}
            </p>
          </div>
          <Button type="button" variant="destructive">
            {t("deleteAccount")}
          </Button>
        </div>
      </div>

      <Modal
        open={isPasswordModalOpen}
        onClose={closePasswordModal}
        title={t("changePassword")}
        description={t("passwordModalDescription")}
        size="sm"
        footer={
          <div className="flex justify-end">
            {passwordChanged ? (
              <Button type="button" onClick={closePasswordModal}>
                {t("done")}
              </Button>
            ) : (
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closePasswordModal}
                  disabled={savingPassword}
                >
                  {t("cancel")}
                </Button>
                <Button
                  type="submit"
                  form="change-password-form"
                  loading={savingPassword}
                >
                  {t("updatePassword")}
                </Button>
              </div>
            )}
          </div>
        }
      >
        {passwordChanged ? (
          <p className="text-sm text-green-400" role="status">
            {t("passwordUpdated")}
          </p>
        ) : (
          <form
            id="change-password-form"
            onSubmit={handlePasswordChange}
            className="space-y-4"
          >
            <Password
              label={t("currentPassword")}
              autoComplete="current-password"
              value={passwordValues.currentPassword}
              error={passwordErrors.currentPassword}
              disabled={savingPassword}
              onChange={(event) => {
                setPasswordValues((current) => ({
                  ...current,
                  currentPassword: event.currentTarget.value,
                }))
                setPasswordErrors((current) => ({
                  ...current,
                  currentPassword: undefined,
                }))
                setPasswordError("")
              }}
            />
            <Password
              label={t("newPassword")}
              autoComplete="new-password"
              helperText={validationMessages.password.requirements}
              value={passwordValues.newPassword}
              error={passwordErrors.newPassword}
              disabled={savingPassword}
              onChange={(event) => {
                setPasswordValues((current) => ({
                  ...current,
                  newPassword: event.currentTarget.value,
                }))
                setPasswordErrors((current) => ({
                  ...current,
                  newPassword: undefined,
                }))
                setPasswordError("")
              }}
            />
            <Password
              label={t("confirmPassword")}
              autoComplete="new-password"
              value={passwordValues.confirmPassword}
              error={passwordErrors.confirmPassword}
              disabled={savingPassword}
              onChange={(event) => {
                setPasswordValues((current) => ({
                  ...current,
                  confirmPassword: event.currentTarget.value,
                }))
                setPasswordErrors((current) => ({
                  ...current,
                  confirmPassword: undefined,
                }))
                setPasswordError("")
              }}
            />
            {passwordError && (
              <p className="text-sm text-red-400" role="alert">
                {passwordError}
              </p>
            )}
          </form>
        )}
      </Modal>
    </section>
  )
}

export default PrivacyAndDataForm
