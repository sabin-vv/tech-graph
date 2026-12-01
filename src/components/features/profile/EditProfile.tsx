"use client"

import { useMutation } from "@apollo/client/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Textarea from "@/components/ui/Textarea"
import { useAuth } from "@/context/AuthContext"
import type { MeQuery } from "@/generated/graphql/graphql"
import {
  CONFIRM_AVATAR_UPLOAD,
  CREATE_AVATAR_UPLOAD_URL,
  UPDATE_PROFILE,
} from "@/graphql/auth/mutations"
import { AppError } from "@/lib/error"
import { getAuthValidationMessages } from "@/lib/validationMessages"
import {
  createSkillsSchema,
  createUpdateProfileSchema,
  type UpdateProfileData,
} from "@/schemas/auth.schema"

const MAX_SKILL_COUNT = 10
const MAX_SKILL_LENGTH = 30

const SKILL_CHIP_CLASS =
  "border-border text-primary bg-primary/10 flex items-center gap-1 rounded-md border px-2 py-1 text-sm"

type ProfileFormData = Omit<UpdateProfileData, "skills">

type User = NonNullable<MeQuery["me"]>

interface EditProfileProps {
  editStatus: (value: boolean) => void
  userData: User
}

const EditProfile = ({ editStatus, userData }: EditProfileProps) => {
  const { updateUser } = useAuth()
  const t = useTranslations("profile")
  const validation = useTranslations("validation")
  const validationMessages = getAuthValidationMessages(validation)
  const profileSchema = createUpdateProfileSchema(validationMessages)
  const skillsSchema = createSkillsSchema(validationMessages)
  const [skills, setSkills] = useState<string[]>(userData.skills)
  const [skillInput, setSkillInput] = useState("")
  const [skillError, setSkillError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema.omit({ skills: true })),
    defaultValues: {
      name: userData.name,
      email: userData.email,
      jobTitle: userData.jobTitle || "",
      location: userData.location || "",
      bio: userData.bio || "",
    },
  })

  const [updateProfile, { loading: updatingProfile }] =
    useMutation(UPDATE_PROFILE)
  const [createAvatarUploadUrl, { loading: creatingAvatarUploadUrl }] =
    useMutation(CREATE_AVATAR_UPLOAD_URL)
  const [confirmAvatarUpload, { loading: confirmingAvatarUpload }] =
    useMutation(CONFIRM_AVATAR_UPLOAD)
  const profileSaving = updatingProfile
  const avatarSaving = creatingAvatarUploadUrl || confirmingAvatarUpload

  const addSkill = () => {
    const trimmed = skillInput.trim()

    if (!trimmed) {
      return
    }

    if (trimmed.length > MAX_SKILL_LENGTH) {
      setSkillError(validationMessages.skills.maxLength)
      return
    }

    if (skills.length >= MAX_SKILL_COUNT) {
      setSkillError(validationMessages.skills.maxCount)
      return
    }

    if (skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkillError(validationMessages.skills.alreadyExists)
      return
    }

    setSkillError(null)
    setSkills([...skills, trimmed])
    setSkillInput("")
  }

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addSkill()
      return
    }

    if (e.key === "Backspace" && !skillInput && skills.length > 0) {
      setSkills(skills.slice(0, -1))
    }
  }

  const onSubmit = async (formData: ProfileFormData) => {
    const parsed = skillsSchema.safeParse(skills)

    if (!parsed.success) {
      setSkillError(
        parsed.error.issues[0]?.message ?? validationMessages.skills.invalid,
      )
      return
    }

    try {
      const { data } = await updateProfile({
        variables: {
          input: {
            ...formData,
            skills: parsed.data,
          },
        },
      })
      if (!data?.updateProfile) throw new Error(t("updateError"))
      updateUser(data.updateProfile)
      editStatus(false)
      toast.success(t("updateSuccess"))
    } catch (error) {
      toast.error(AppError(error).message)
    }
  }

  const handleAvatarUpload = async (file: File) => {
    try {
      const { data: uploadData } = await createAvatarUploadUrl({
        variables: {
          input: {
            contentType: file.type,
            size: file.size,
          },
        },
      })

      const upload = uploadData?.createAvatarUploadUrl
      if (!upload) throw new Error(t("avatarPrepareError"))

      const uploadResponse = await fetch(upload.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": upload.contentType },
        body: file,
      })

      if (!uploadResponse.ok) throw new Error(t("avatarUploadError"))

      const { data: confirmedData } = await confirmAvatarUpload({
        variables: { objectKey: upload.objectKey },
      })

      if (!confirmedData?.confirmAvatarUpload) {
        throw new Error(t("avatarSaveError"))
      }

      updateUser(confirmedData.confirmAvatarUpload)
      toast.success(t("avatarSuccess"))
    } catch (error) {
      toast.error(AppError(error).message)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-w-0 flex-1 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
          {t("about")}
        </h1>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => editStatus(false)}>
            {t("cancel")}
          </Button>
          <Button type="submit" loading={profileSaving}>
            {t("save")}
          </Button>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <input
            id="avatar"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void handleAvatarUpload(file)
            }}
          />
          {avatarSaving && (
            <span className="text-text-muted ml-3 text-xs">
              {t("uploadingPicture")}
            </span>
          )}
        </div>

        <Input
          label={t("fields.name.label")}
          placeholder={t("fields.name.placeholder")}
          {...register("name")}
          error={errors.name && errors.name.message}
        />
        <Input
          label={t("fields.title.label")}
          placeholder={t("fields.title.placeholder")}
          {...register("jobTitle")}
          error={errors.jobTitle && errors.jobTitle.message}
        />
        <Input
          label={t("fields.email.label")}
          placeholder={t("fields.email.placeholder")}
          {...register("email")}
          error={errors.email && errors.email.message}
        />
        <Input
          label={t("fields.location.label")}
          placeholder={t("fields.location.placeholder")}
          {...register("location")}
          error={errors.location && errors.location.message}
        />
        <Textarea
          label={t("fields.bio.label")}
          placeholder={t("fields.bio.placeholder")}
          {...register("bio")}
          error={errors.bio && errors.bio.message}
        />

        <div className="w-full">
          <label
            htmlFor="skills"
            className="text-text-secondary mb-1 block text-sm font-medium"
          >
            {t("fields.skills.label")}
          </label>

          <div className="border-border bg-background-secondary focus-within:ring-primary flex flex-wrap items-center gap-2 rounded-md border px-3 py-2 focus-within:ring-2 focus-within:ring-offset-0 focus-within:outline-none">
            {skills.map((skill, index) => (
              <span key={`${skill}-${index}`} className={SKILL_CHIP_CLASS}>
                {skill}
                <button
                  type="button"
                  onClick={() =>
                    setSkills(skills.filter((_, i) => i !== index))
                  }
                  aria-label={t("removeSkill", { skill })}
                  className="hover:text-danger cursor-pointer"
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </span>
            ))}

            <input
              id="skills"
              type="text"
              value={skillInput}
              onChange={(e) => {
                setSkillError(null)
                setSkillInput(e.target.value)
              }}
              onKeyDown={handleSkillKeyDown}
              onBlur={addSkill}
              placeholder={
                skills.length >= MAX_SKILL_COUNT
                  ? t("skillLimitReached")
                  : t("addSkill")
              }
              disabled={skills.length >= MAX_SKILL_COUNT}
              className="placeholder-text-muted min-w-24 flex-1 border-none bg-transparent text-base focus-within:outline-hidden"
            />
          </div>

          {skillError && (
            <p className="mt-1 text-sm text-red-400">{skillError}</p>
          )}
        </div>
      </div>
    </form>
  )
}
export default EditProfile
