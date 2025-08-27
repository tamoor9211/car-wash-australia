"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { EmployeeService, employeeRoles, type Employee, type EmployeeStatus, type EmployeeRole } from "@/lib/employees"
import { Search, Eye, Edit, Mail, Phone, DollarSign } from "lucide-react"
import { EmployeeDetails } from "./employee-details"
import { EmployeeActions } from "./employee-actions"

interface EmployeeListProps {
  onEditEmployee?: (employee: Employee) => void
}

export function EmployeeList({ onEditEmployee }: EmployeeListProps) {
  const [employees, setEmployees] = useState<Employee[]>(EmployeeService.getAllEmployees())
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<EmployeeStatus | "all">("all")
  const [roleFilter, setRoleFilter] = useState<EmployeeRole | "all">("all")
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  const handleStatusUpdate = (employeeId: string, newStatus: EmployeeStatus) => {
    const result = EmployeeService.updateEmployeeStatus(employeeId, newStatus)
    if (result.success) {
      setEmployees(EmployeeService.getAllEmployees())
    }
  }

  const handleDeleteEmployee = (employeeId: string) => {
    const result = EmployeeService.deleteEmployee(employeeId)
    if (result.success) {
      setEmployees(EmployeeService.getAllEmployees())
    }
  }

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.phone.includes(searchTerm)

    const matchesStatus = statusFilter === "all" || employee.status === statusFilter
    const matchesRole = roleFilter === "all" || employee.role === roleFilter

    return matchesSearch && matchesStatus && matchesRole
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getFullName = (employee: Employee) => {
    return `${employee.firstName} ${employee.lastName}`
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Employee Management</CardTitle>
          <CardDescription>Manage employee records, roles, and status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-4 rounded-lg border mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by name, email, employee ID, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 cursor-pointer bg-white"
                />
              </div>
              <Select value={statusFilter} onValueChange={(value: EmployeeStatus | "all") => setStatusFilter(value)}>
                <SelectTrigger className="w-full sm:w-48 cursor-pointer bg-white">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="cursor-pointer">
                    All Status
                  </SelectItem>
                  <SelectItem value="active" className="cursor-pointer">
                    Active
                  </SelectItem>
                  <SelectItem value="inactive" className="cursor-pointer">
                    Inactive
                  </SelectItem>
                  <SelectItem value="on-leave" className="cursor-pointer">
                    On Leave
                  </SelectItem>
                  <SelectItem value="terminated" className="cursor-pointer">
                    Terminated
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={(value: EmployeeRole | "all") => setRoleFilter(value)}>
                <SelectTrigger className="w-full sm:w-48 cursor-pointer bg-white">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="cursor-pointer">
                    All Roles
                  </SelectItem>
                  {Object.entries(employeeRoles).map(([key, role]) => (
                    <SelectItem key={key} value={key} className="cursor-pointer">
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Employee Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Active</span>
                </div>
                <p className="text-2xl font-bold mt-1">{employees.filter((e) => e.status === "active").length}</p>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium">On Leave</span>
                </div>
                <p className="text-2xl font-bold mt-1">{employees.filter((e) => e.status === "on-leave").length}</p>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">Supervisors</span>
                </div>
                <p className="text-2xl font-bold mt-1">
                  {employees.filter((e) => e.role === "supervisor" || e.role === "manager").length}
                </p>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm font-medium">Total Staff</span>
                </div>
                <p className="text-2xl font-bold mt-1">{employees.length}</p>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="cursor-pointer">Employee</TableHead>
                  <TableHead className="cursor-pointer">Contact</TableHead>
                  <TableHead className="cursor-pointer">Role</TableHead>
                  <TableHead className="cursor-pointer">Status</TableHead>
                  <TableHead className="cursor-pointer">Hire Date</TableHead>
                  <TableHead className="cursor-pointer">Hourly Rate</TableHead>
                  <TableHead className="cursor-pointer">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No employees found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredEmployees.map((employee) => (
                    <TableRow key={employee.id} className="hover:bg-gray-50 cursor-pointer">
                      <TableCell className="bg-white">
                        <div>
                          <p className="font-medium">{getFullName(employee)}</p>
                          <p className="text-sm text-muted-foreground">{employee.employeeId}</p>
                        </div>
                      </TableCell>
                      <TableCell className="bg-white">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span className="truncate max-w-32">{employee.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span>{employee.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="bg-white">
                        <Badge className={EmployeeService.getRoleColor(employee.role)}>
                          {employeeRoles[employee.role].name}
                        </Badge>
                      </TableCell>
                      <TableCell className="bg-white">
                        <Badge className={EmployeeService.getStatusColor(employee.status)}>
                          {EmployeeService.getStatusLabel(employee.status)}
                        </Badge>
                      </TableCell>
                      <TableCell className="bg-white">
                        <p className="font-medium">{formatDate(employee.hireDate)}</p>
                      </TableCell>
                      <TableCell className="bg-white">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{employee.hourlyRate.toFixed(2)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="bg-white">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedEmployee(employee)}
                            className="cursor-pointer"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onEditEmployee?.(employee)}
                            className="cursor-pointer"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <EmployeeActions
                            employee={employee}
                            onStatusUpdate={handleStatusUpdate}
                            onDelete={handleDeleteEmployee}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Employee Details Modal */}
      {selectedEmployee && (
        <EmployeeDetails
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onEdit={() => {
            onEditEmployee?.(selectedEmployee)
            setSelectedEmployee(null)
          }}
        />
      )}
    </div>
  )
}
