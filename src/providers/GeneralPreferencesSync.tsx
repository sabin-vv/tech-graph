"use client"

import { useQuery } from "@apollo/client/react"
import { Fragment, type ReactNode, useEffect, useState } from "react"
import { toast } from "sonner"

import { useAuth } from "@/context/AuthContext"
import { USER_SETTINGS } from "@/graphql/settings/queries"
import {
  DATE_PREFERENCES_EVENT,
  saveDatePreference,
} from "@/lib/datePreferences"
import { AppError } from "@/lib/error"

const GeneralPreferencesSync = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [preferenceVersion, setPreferenceVersion] = useState(0)
  const { data, loading, error } = useQuery(USER_SETTINGS, {
    fetchPolicy: "cache-and-network",
    skip: !user,
  })

  useEffect(() => {
    const handlePreferenceChange = () => {
      setPreferenceVersion((version) => version + 1)
    }

    window.addEventListener(DATE_PREFERENCES_EVENT, handlePreferenceChange)
    return () =>
      window.removeEventListener(DATE_PREFERENCES_EVENT, handlePreferenceChange)
  }, [])

  useEffect(() => {
    if (!user || loading || error || !data?.userSettings) return

    try {
      const { timeZone, dateFormat } = data?.userSettings

      saveDatePreference({ timeZone, dateFormat })
    } catch (error) {
      toast.error(AppError(error).message)
    }
  }, [data, loading, error, user])

  return <Fragment key={preferenceVersion}>{children}</Fragment>
}
export default GeneralPreferencesSync
