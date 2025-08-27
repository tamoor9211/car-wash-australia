// Mock authentication system for demo purposes
export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "employee" // Removed manager role, keeping only admin and employee
  avatar?: string
}

// Mock users for demo
export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@carwash.com.au",
    name: "John Smith",
    role: "admin",
    avatar: "/admin-avatar.png",
  },
  {
    id: "2",
    email: "employee@carwash.com.au",
    name: "Mike Wilson",
    role: "employee",
    avatar: "/employee-avatar.png",
  },
]

export class AuthService {
  private static currentUser: User | null = null

  static async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    console.log("[v0] AuthService.login called with:", { email, password })

    // Mock validation - in real app, this would be server-side
    if (!email || !password) {
      console.log("[v0] Missing email or password")
      return { success: false, error: "Email and password are required" }
    }

    if (!email.includes("@")) {
      console.log("[v0] Invalid email format")
      return { success: false, error: "Please enter a valid email address" }
    }

    if (password.length < 6) {
      console.log("[v0] Password too short")
      return { success: false, error: "Password must be at least 6 characters" }
    }

    // Find user by email
    const user = mockUsers.find((u) => u.email === email)
    console.log("[v0] User lookup result:", user)

    if (!user) {
      console.log("[v0] User not found for email:", email)
      return { success: false, error: "Invalid email or password" }
    }

    // Mock password check (in real app, would verify hashed password)
    if (password !== "password123") {
      console.log("[v0] Password mismatch. Expected: password123, Got:", password)
      return { success: false, error: "Invalid email or password" }
    }

    console.log("[v0] Authentication successful for user:", user)
    this.currentUser = user
    localStorage.setItem("currentUser", JSON.stringify(user))
    return { success: true, user }
  }

  static logout(): void {
    this.currentUser = null
    localStorage.removeItem("currentUser")
  }

  static getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("currentUser")
      if (stored) {
        this.currentUser = JSON.parse(stored)
        return this.currentUser
      }
    }

    return null
  }

  static isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  }

  static hasRole(role: User["role"]): boolean {
    const user = this.getCurrentUser()
    return user?.role === role
  }

  static hasAnyRole(roles: User["role"][]): boolean {
    const user = this.getCurrentUser()
    return user ? roles.includes(user.role) : false
  }
}
