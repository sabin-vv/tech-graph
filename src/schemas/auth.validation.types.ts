export interface AuthValidationMessages {
  currentPassword: {
    required: string
  }
  name: {
    min: string
    max: string
    lettersOnly: string
  }
  email: {
    invalid: string
  }
  password: {
    required: string
    requirements: string
    min: string
    lowercase: string
    uppercase: string
    number: string
  }
  confirmPassword: {
    required: string
    mismatch: string
  }
  skills: {
    empty: string
    maxLength: string
    maxCount: string
    duplicate: string
    alreadyExists: string
    invalid: string
  }
  profile: {
    jobTitleMaxLength: string
    locationMaxLength: string
    bioMaxLength: string
  }
}
