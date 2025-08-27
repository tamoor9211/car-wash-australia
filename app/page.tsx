"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AuthService } from "@/lib/auth"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    const user = AuthService.getCurrentUser()

    if (!user) {
      router.push("/login")
    } else if (user.role === "employee") {
      router.push("/employee")
    } else {
      router.push("/dashboard")
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-serif mb-4">Car Wash Australia</h1>
        <p className="text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  )
}
