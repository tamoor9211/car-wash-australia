// Employee management system with CRUD operations and role management

export type EmployeeRole = "manager" | "supervisor" | "washer" | "detailer" | "cashier"
export type EmployeeStatus = "active" | "inactive" | "on-leave" | "terminated"

export interface Employee {
  id: string
  employeeId: string // Unique employee ID (e.g., EMP001)
  firstName: string
  lastName: string
  email: string
  phone: string
  address?: string
  role: EmployeeRole
  status: EmployeeStatus
  hireDate: string
  hourlyRate: number
  emergencyContact?: {
    name: string
    phone: string
    relationship: string
  }
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface EmployeeFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  address?: string
  role: EmployeeRole
  hourlyRate: number
  hireDate: string
  emergencyContactName?: string
  emergencyContactPhone?: string
  emergencyContactRelationship?: string
  notes?: string
}

export const employeeRoles: Record<EmployeeRole, { name: string; description: string }> = {
  manager: { name: "Manager", description: "Full system access and team management" },
  supervisor: { name: "Supervisor", description: "Oversees daily operations and staff" },
  washer: { name: "Car Washer", description: "Performs basic and premium wash services" },
  detailer: { name: "Detailer", description: "Specializes in detailed cleaning services" },
  cashier: { name: "Cashier", description: "Handles payments and customer service" },
}

// Mock employee data
export const mockEmployees: Employee[] = [
  {
    id: "1",
    employeeId: "EMP001",
    firstName: "Mike",
    lastName: "Wilson",
    email: "mike.wilson@carwash.com.au",
    phone: "+61 400 111 222",
    address: "123 Worker St, Sydney NSW 2000",
    role: "washer",
    status: "active",
    hireDate: "2023-03-15T00:00:00Z",
    hourlyRate: 25.5,
    emergencyContact: {
      name: "Sarah Wilson",
      phone: "+61 400 333 444",
      relationship: "Spouse",
    },
    notes: "Experienced with premium services, reliable worker",
    createdAt: "2023-03-15T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z",
  },
  {
    id: "2",
    employeeId: "EMP002",
    firstName: "Sarah",
    lastName: "Davis",
    email: "sarah.davis@carwash.com.au",
    phone: "+61 400 555 666",
    address: "456 Staff Ave, Melbourne VIC 3000",
    role: "detailer",
    status: "active",
    hireDate: "2023-05-20T00:00:00Z",
    hourlyRate: 28.0,
    emergencyContact: {
      name: "John Davis",
      phone: "+61 400 777 888",
      relationship: "Father",
    },
    notes: "Specialist in luxury vehicle detailing",
    createdAt: "2023-05-20T00:00:00Z",
    updatedAt: "2024-01-08T00:00:00Z",
  },
  {
    id: "3",
    employeeId: "EMP003",
    firstName: "Tom",
    lastName: "Brown",
    email: "tom.brown@carwash.com.au",
    phone: "+61 400 999 000",
    address: "789 Team Rd, Brisbane QLD 4000",
    role: "supervisor",
    status: "active",
    hireDate: "2022-11-10T00:00:00Z",
    hourlyRate: 32.0,
    emergencyContact: {
      name: "Lisa Brown",
      phone: "+61 400 111 000",
      relationship: "Wife",
    },
    notes: "Team leader, excellent customer service skills",
    createdAt: "2022-11-10T00:00:00Z",
    updatedAt: "2024-01-12T00:00:00Z",
  },
  {
    id: "4",
    employeeId: "EMP004",
    firstName: "Lisa",
    lastName: "Johnson",
    email: "lisa.johnson@carwash.com.au",
    phone: "+61 400 222 333",
    address: "321 Crew St, Perth WA 6000",
    role: "cashier",
    status: "active",
    hireDate: "2023-08-01T00:00:00Z",
    hourlyRate: 24.0,
    emergencyContact: {
      name: "Mark Johnson",
      phone: "+61 400 444 555",
      relationship: "Brother",
    },
    createdAt: "2023-08-01T00:00:00Z",
    updatedAt: "2024-01-05T00:00:00Z",
  },
  {
    id: "5",
    employeeId: "EMP005",
    firstName: "James",
    lastName: "Miller",
    email: "james.miller@carwash.com.au",
    phone: "+61 400 666 777",
    role: "washer",
    status: "on-leave",
    hireDate: "2023-09-15T00:00:00Z",
    hourlyRate: 25.0,
    notes: "On medical leave, expected return February 2024",
    createdAt: "2023-09-15T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

export class EmployeeService {
  private static employees: Employee[] = [...mockEmployees]
  private static nextEmployeeNumber = 6

  static getAllEmployees(): Employee[] {
    return this.employees.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  static getEmployeeById(id: string): Employee | undefined {
    return this.employees.find((employee) => employee.id === id)
  }

  static getEmployeesByStatus(status: EmployeeStatus): Employee[] {
    return this.employees.filter((employee) => employee.status === status)
  }

  static getEmployeesByRole(role: EmployeeRole): Employee[] {
    return this.employees.filter((employee) => employee.role === role)
  }

  static searchEmployees(query: string): Employee[] {
    const lowercaseQuery = query.toLowerCase()
    return this.employees.filter(
      (employee) =>
        employee.firstName.toLowerCase().includes(lowercaseQuery) ||
        employee.lastName.toLowerCase().includes(lowercaseQuery) ||
        employee.email.toLowerCase().includes(lowercaseQuery) ||
        employee.employeeId.toLowerCase().includes(lowercaseQuery) ||
        employee.phone.includes(query),
    )
  }

  static createEmployee(data: EmployeeFormData): { success: boolean; employee?: Employee; error?: string } {
    // Validation
    const validation = this.validateEmployeeData(data)
    if (!validation.isValid) {
      return { success: false, error: validation.error }
    }

    // Check for duplicate email
    const existingEmployee = this.employees.find((emp) => emp.email === data.email)
    if (existingEmployee) {
      return { success: false, error: "An employee with this email already exists" }
    }

    const newEmployee: Employee = {
      id: Date.now().toString(),
      employeeId: `EMP${String(this.nextEmployeeNumber).padStart(3, "0")}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      address: data.address,
      role: data.role,
      status: "active",
      hireDate: data.hireDate,
      hourlyRate: data.hourlyRate,
      emergencyContact:
        data.emergencyContactName && data.emergencyContactPhone
          ? {
              name: data.emergencyContactName,
              phone: data.emergencyContactPhone,
              relationship: data.emergencyContactRelationship || "Not specified",
            }
          : undefined,
      notes: data.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    this.employees.unshift(newEmployee)
    this.nextEmployeeNumber++
    return { success: true, employee: newEmployee }
  }

  static updateEmployee(
    id: string,
    data: Partial<EmployeeFormData>,
  ): { success: boolean; employee?: Employee; error?: string } {
    const employeeIndex = this.employees.findIndex((emp) => emp.id === id)
    if (employeeIndex === -1) {
      return { success: false, error: "Employee not found" }
    }

    const currentEmployee = this.employees[employeeIndex]

    // Check for duplicate email (excluding current employee)
    if (data.email && data.email !== currentEmployee.email) {
      const existingEmployee = this.employees.find((emp) => emp.email === data.email && emp.id !== id)
      if (existingEmployee) {
        return { success: false, error: "An employee with this email already exists" }
      }
    }

    // Update employee data
    const updatedEmployee: Employee = {
      ...currentEmployee,
      ...data,
      emergencyContact:
        data.emergencyContactName && data.emergencyContactPhone
          ? {
              name: data.emergencyContactName,
              phone: data.emergencyContactPhone,
              relationship: data.emergencyContactRelationship || "Not specified",
            }
          : currentEmployee.emergencyContact,
      updatedAt: new Date().toISOString(),
    }

    this.employees[employeeIndex] = updatedEmployee
    return { success: true, employee: updatedEmployee }
  }

  static updateEmployeeStatus(
    id: string,
    status: EmployeeStatus,
  ): { success: boolean; employee?: Employee; error?: string } {
    const employee = this.getEmployeeById(id)
    if (!employee) {
      return { success: false, error: "Employee not found" }
    }

    employee.status = status
    employee.updatedAt = new Date().toISOString()

    return { success: true, employee }
  }

  static deleteEmployee(id: string): { success: boolean; error?: string } {
    const employeeIndex = this.employees.findIndex((emp) => emp.id === id)
    if (employeeIndex === -1) {
      return { success: false, error: "Employee not found" }
    }

    this.employees.splice(employeeIndex, 1)
    return { success: true }
  }

  static validateEmployeeData(data: EmployeeFormData): { isValid: boolean; error?: string } {
    if (!data.firstName.trim()) {
      return { isValid: false, error: "First name is required" }
    }

    if (!data.lastName.trim()) {
      return { isValid: false, error: "Last name is required" }
    }

    if (!data.email.trim() || !data.email.includes("@")) {
      return { isValid: false, error: "Valid email address is required" }
    }

    if (!data.phone.trim()) {
      return { isValid: false, error: "Phone number is required" }
    }

    if (!data.hireDate) {
      return { isValid: false, error: "Hire date is required" }
    }

    if (data.hourlyRate <= 0) {
      return { isValid: false, error: "Hourly rate must be greater than 0" }
    }

    // Check if hire date is not in the future
    const hireDate = new Date(data.hireDate)
    const today = new Date()
    today.setHours(23, 59, 59, 999) // End of today

    if (hireDate > today) {
      return { isValid: false, error: "Hire date cannot be in the future" }
    }

    return { isValid: true }
  }

  static getEmployeeStats() {
    const total = this.employees.length
    const statusBreakdown = {
      active: this.employees.filter((emp) => emp.status === "active").length,
      inactive: this.employees.filter((emp) => emp.status === "inactive").length,
      "on-leave": this.employees.filter((emp) => emp.status === "on-leave").length,
      terminated: this.employees.filter((emp) => emp.status === "terminated").length,
    }

    const roleBreakdown = {
      manager: this.employees.filter((emp) => emp.role === "manager").length,
      supervisor: this.employees.filter((emp) => emp.role === "supervisor").length,
      washer: this.employees.filter((emp) => emp.role === "washer").length,
      detailer: this.employees.filter((emp) => emp.role === "detailer").length,
      cashier: this.employees.filter((emp) => emp.role === "cashier").length,
    }

    const averageHourlyRate = this.employees.reduce((sum, emp) => sum + emp.hourlyRate, 0) / total || 0

    return {
      total,
      statusBreakdown,
      roleBreakdown,
      averageHourlyRate,
    }
  }

  static getStatusColor(status: EmployeeStatus): string {
    const colors: Record<EmployeeStatus, string> = {
      active: "bg-green-100 text-green-800",
      inactive: "bg-gray-100 text-gray-800",
      "on-leave": "bg-yellow-100 text-yellow-800",
      terminated: "bg-red-100 text-red-800",
    }
    return colors[status]
  }

  static getStatusLabel(status: EmployeeStatus): string {
    const labels: Record<EmployeeStatus, string> = {
      active: "Active",
      inactive: "Inactive",
      "on-leave": "On Leave",
      terminated: "Terminated",
    }
    return labels[status]
  }

  static getRoleColor(role: EmployeeRole): string {
    const colors: Record<EmployeeRole, string> = {
      manager: "bg-purple-100 text-purple-800",
      supervisor: "bg-blue-100 text-blue-800",
      washer: "bg-green-100 text-green-800",
      detailer: "bg-orange-100 text-orange-800",
      cashier: "bg-pink-100 text-pink-800",
    }
    return colors[role]
  }
}
