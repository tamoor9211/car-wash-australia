"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { EmployeeList } from "@/components/employees/employee-list"
import { EmployeeForm } from "@/components/employees/employee-form"
import { EmployeeService, type Employee } from "@/lib/employees"
import { Plus, Users, DollarSign, UserCheck, Clock } from "lucide-react"

export default function EmployeesPage() {
  const [showEmployeeForm, setShowEmployeeForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)

  const stats = EmployeeService.getEmployeeStats()

  const handleEmployeeSuccess = () => {
    setShowEmployeeForm(false)
    setEditingEmployee(null)
    // Refresh the employee list by re-rendering the component
    window.location.reload()
  }

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee)
    setShowEmployeeForm(true)
  }

  const handleNewEmployee = () => {
    setEditingEmployee(null)
    setShowEmployeeForm(true)
  }

  return (
    <DashboardLayout allowedRoles={["admin", "manager"]}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-serif font-bold">Employee Management</h1>
            <p className="text-muted-foreground">Manage employee records, roles, and status</p>
          </div>
          <Button onClick={handleNewEmployee}>
            <Plus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        </div>

        {/* Employee Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">{stats.statusBreakdown.active} currently active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.statusBreakdown.active}</div>
              <p className="text-xs text-muted-foreground">
                {stats.statusBreakdown["on-leave"]} on leave, {stats.statusBreakdown.inactive} inactive
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Hourly Rate</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.averageHourlyRate.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Across all active employees</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Management Staff</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.roleBreakdown.manager + stats.roleBreakdown.supervisor}</div>
              <p className="text-xs text-muted-foreground">
                {stats.roleBreakdown.manager} managers, {stats.roleBreakdown.supervisor} supervisors
              </p>
            </CardContent>
          </Card>
        </div>

        <EmployeeList onEditEmployee={handleEditEmployee} />

        {/* Employee Form Dialog */}
        <Dialog open={showEmployeeForm} onOpenChange={setShowEmployeeForm}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <EmployeeForm
              employee={editingEmployee || undefined}
              onSuccess={handleEmployeeSuccess}
              onCancel={() => setShowEmployeeForm(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
