"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TimeClock } from "@/components/employee-portal/time-clock"
import { AuthService } from "@/lib/auth"
import { EmployeeService } from "@/lib/employees"
import { User, Mail, Phone, DollarSign } from "lucide-react"

export default function EmployeeDashboardPage() {
  const user = AuthService.getCurrentUser()
  const employee = user ? EmployeeService.getAllEmployees().find((emp) => emp.email === user.email) : null

  if (!employee) {
    return (
      <DashboardLayout allowedRoles={["employee"]}>
        <div className="p-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-center text-muted-foreground">Employee information not found</p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout allowedRoles={["employee"]}>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-serif font-bold">Welcome, {employee.firstName}!</h1>
          <p className="text-muted-foreground">Employee Dashboard - Car Wash Australia</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Employee Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Your Information</CardTitle>
              <CardDescription>Employee details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">
                    {employee.firstName} {employee.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">{employee.employeeId}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{employee.email}</p>
                  <p className="text-sm text-muted-foreground">Email Address</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{employee.phone}</p>
                  <p className="text-sm text-muted-foreground">Phone Number</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">${employee.hourlyRate.toFixed(2)}/hour</p>
                  <p className="text-sm text-muted-foreground">Hourly Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Time Clock */}
          <div className="lg:col-span-2">
            <TimeClock />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
