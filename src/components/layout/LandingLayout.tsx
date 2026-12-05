import type { ReactNode } from "react"

import LandingNavbar from "./LandingNavbar"

interface LandingLayoutProps {
  children: ReactNode
}

const LandingLayout = ({ children }: LandingLayoutProps) => {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden">
      <div className="shrink-0">
        <LandingNavbar />
      </div>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}

export default LandingLayout
