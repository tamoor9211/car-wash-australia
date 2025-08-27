"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AuthService } from "@/lib/auth"
import { Loader2 } from "lucide-react"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [debugInfo, setDebugInfo] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted!")
    setError("")
    setIsLoading(true)
    setDebugInfo("Starting login process...")

    console.log("[v0] Login attempt with:", { email, password })

    try {
      setDebugInfo("Calling AuthService.login...")
      const result = await AuthService.login(email, password)
      console.log("[v0] Login result:", result)
      setDebugInfo(`Login result: ${result.success ? "Success" : "Failed"}`)

      if (result.success && result.user) {
        console.log("[v0] Login successful, redirecting user with role:", result.user.role)
        setDebugInfo(`Redirecting ${result.user.role} user...`)

        // Add a small delay to show the redirect message
        setTimeout(() => {
          if (result.user.role === "employee") {
            router.push("/employee")
          } else {
            router.push("/dashboard")
          }
        }, 500)
      } else {
        console.log("[v0] Login failed:", result.error)
        setError(result.error || "Login failed")
        setDebugInfo("")
      }
    } catch (err) {
      console.log("[v0] Login error:", err)
      setError("An unexpected error occurred")
      setDebugInfo("")
    } finally {
      if (!debugInfo.includes("Redirecting")) {
        setIsLoading(false)
      }
    }
  }

  const quickFill = (userType: "admin" | "manager" | "employee") => {
    setEmail(`${userType}@carwash.com.au`)
    setPassword("password123")
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-serif">Car Wash Australia</CardTitle>
        <CardDescription>Sign in to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {debugInfo && (
            <Alert>
              <AlertDescription className="text-blue-600">{debugInfo}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Quick Fill:</p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => quickFill("admin")} disabled={isLoading}>
              Admin
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => quickFill("manager")} disabled={isLoading}>
              Manager
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => quickFill("employee")}
              disabled={isLoading}
            >
              Employee
            </Button>
          </div>
        </div>

        <div className="mt-6 text-sm text-muted-foreground">
          <p className="font-medium mb-2">Demo Credentials:</p>
          <div className="space-y-1">
            <p>
              <strong>Admin:</strong> admin@carwash.com.au
            </p>
            <p>
              <strong>Manager:</strong> manager@carwash.com.au
            </p>
            <p>
              <strong>Employee:</strong> employee@carwash.com.au
            </p>
            <p>
              <strong>Password:</strong> password123
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
