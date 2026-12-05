import { graphql } from "@/generated/graphql"

export const LOGIN = graphql(`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      user {
        id
        name
        email
      }
    }
  }
`)

export const CHANGE_PASSWORD = graphql(`
  mutation ChangePassword($currentPassword: String!, $newPassword: String!) {
    changePassword(
      currentPassword: $currentPassword
      newPassword: $newPassword
    )
  }
`)

export const SIGNUP = graphql(`
  mutation Signup($input: SignupInput!, $verificationToken: String!) {
    signup(input: $input, verificationToken: $verificationToken) {
      user {
        id
        name
        email
      }
    }
  }
`)

export const LOGOUT = graphql(`
  mutation Logout {
    logout
  }
`)

export const CREATE_SIGNUP_OTP = graphql(`
  mutation CreateSignupOtp($email: String!) {
    createSignupOtp(email: $email) {
      challengeId
      expiresIn
    }
  }
`)

export const VERIFY_SIGNUP_OTP = graphql(`
  mutation VerifySignupOtp(
    $email: String!
    $challengeId: ID!
    $otp: String!
  ) {
    verifySignupOtp(email: $email, challengeId: $challengeId, otp: $otp) {
      verificationToken
    }
  }
`)

export const UPDATE_PROFILE = graphql(`
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
      name
      email
      jobTitle
      location
      bio
      skills
      avatarUrl
    }
  }
`)

export const CREATE_AVATAR_UPLOAD_URL = graphql(`
  mutation CreateAvatarUploadUrl($input: CreateAvatarUploadUrlInput!) {
    createAvatarUploadUrl(input: $input) {
      uploadUrl
      objectKey
      contentType
      expiresIn
    }
  }
`)

export const CONFIRM_AVATAR_UPLOAD = graphql(`
  mutation ConfirmAvatarUpload($objectKey: String!) {
    confirmAvatarUpload(objectKey: $objectKey) {
      id
      name
      email
      jobTitle
      location
      bio
      skills
      avatarUrl
    }
  }
`)
