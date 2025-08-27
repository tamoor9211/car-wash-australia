// Booking management system with mock data and validation

export type BookingStatus = "pending" | "approved" | "rejected" | "in-progress" | "completed" | "cancelled"

export type ServiceType = "basic" | "premium" | "deluxe" | "full-detail"

export interface Booking {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  serviceType: ServiceType
  vehicleType: string
  vehicleMake: string
  vehicleModel: string
  preferredDate: string
  preferredTime: string
  status: BookingStatus
  notes?: string
  createdAt: string
  updatedAt: string
  assignedEmployee?: string
  estimatedDuration: number // in minutes
  price: number
}

export const serviceTypes: Record<ServiceType, { name: string; price: number; duration: number }> = {
  basic: { name: "Basic Wash", price: 25, duration: 30 },
  premium: { name: "Premium Wash", price: 45, duration: 60 },
  deluxe: { name: "Deluxe Wash", price: 65, duration: 90 },
  "full-detail": { name: "Full Detail", price: 120, duration: 180 },
}

// Mock bookings data
export const mockBookings: Booking[] = [
  {
    id: "1",
    customerName: "John Doe",
    customerEmail: "john.doe@email.com",
    customerPhone: "+61 400 123 456",
    serviceType: "premium",
    vehicleType: "sedan",
    vehicleMake: "Toyota",
    vehicleModel: "Camry",
    preferredDate: "2024-01-15",
    preferredTime: "14:30",
    status: "pending",
    notes: "Please focus on the interior cleaning",
    createdAt: "2024-01-14T10:30:00Z",
    updatedAt: "2024-01-14T10:30:00Z",
    estimatedDuration: 60,
    price: 45,
  },
  {
    id: "2",
    customerName: "Jane Smith",
    customerEmail: "jane.smith@email.com",
    customerPhone: "+61 400 789 012",
    serviceType: "basic",
    vehicleType: "hatchback",
    vehicleMake: "Honda",
    vehicleModel: "Civic",
    preferredDate: "2024-01-15",
    preferredTime: "13:15",
    status: "approved",
    createdAt: "2024-01-14T09:15:00Z",
    updatedAt: "2024-01-14T11:45:00Z",
    assignedEmployee: "Mike Wilson",
    estimatedDuration: 30,
    price: 25,
  },
  {
    id: "3",
    customerName: "Mike Johnson",
    customerEmail: "mike.johnson@email.com",
    customerPhone: "+61 400 345 678",
    serviceType: "deluxe",
    vehicleType: "suv",
    vehicleMake: "Ford",
    vehicleModel: "Territory",
    preferredDate: "2024-01-15",
    preferredTime: "11:45",
    status: "in-progress",
    createdAt: "2024-01-14T08:00:00Z",
    updatedAt: "2024-01-15T11:45:00Z",
    assignedEmployee: "Sarah Davis",
    estimatedDuration: 90,
    price: 65,
  },
  {
    id: "4",
    customerName: "Sarah Wilson",
    customerEmail: "sarah.wilson@email.com",
    customerPhone: "+61 400 567 890",
    serviceType: "full-detail",
    vehicleType: "luxury",
    vehicleMake: "BMW",
    vehicleModel: "X5",
    preferredDate: "2024-01-14",
    preferredTime: "10:00",
    status: "completed",
    createdAt: "2024-01-13T16:30:00Z",
    updatedAt: "2024-01-14T13:00:00Z",
    assignedEmployee: "Tom Brown",
    estimatedDuration: 180,
    price: 120,
  },
  {
    id: "5",
    customerName: "David Lee",
    customerEmail: "david.lee@email.com",
    customerPhone: "+61 400 234 567",
    serviceType: "premium",
    vehicleType: "sedan",
    vehicleMake: "Mazda",
    vehicleModel: "6",
    preferredDate: "2024-01-15",
    preferredTime: "16:00",
    status: "rejected",
    notes: "Fully booked for that time slot",
    createdAt: "2024-01-14T12:00:00Z",
    updatedAt: "2024-01-14T14:30:00Z",
    estimatedDuration: 60,
    price: 45,
  },
]

export interface BookingFormData {
  customerName: string
  customerEmail: string
  customerPhone: string
  serviceType: ServiceType
  vehicleType: string
  vehicleMake: string
  vehicleModel: string
  preferredDate: string
  preferredTime: string
  notes?: string
}

export class BookingService {
  private static bookings: Booking[] = [...mockBookings]

  static getAllBookings(): Booking[] {
    return this.bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  static getBookingById(id: string): Booking | undefined {
    return this.bookings.find((booking) => booking.id === id)
  }

  static getBookingsByStatus(status: BookingStatus): Booking[] {
    return this.bookings.filter((booking) => booking.status === status)
  }

  static createBooking(data: BookingFormData): { success: boolean; booking?: Booking; error?: string } {
    // Validation
    const validation = this.validateBookingData(data)
    if (!validation.isValid) {
      return { success: false, error: validation.error }
    }

    const serviceInfo = serviceTypes[data.serviceType]
    const newBooking: Booking = {
      id: Date.now().toString(),
      ...data,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDuration: serviceInfo.duration,
      price: serviceInfo.price,
    }

    this.bookings.unshift(newBooking)
    return { success: true, booking: newBooking }
  }

  static updateBookingStatus(
    id: string,
    status: BookingStatus,
    assignedEmployee?: string,
  ): { success: boolean; booking?: Booking; error?: string } {
    const booking = this.getBookingById(id)
    if (!booking) {
      return { success: false, error: "Booking not found" }
    }

    // Validate status transitions
    const validTransition = this.isValidStatusTransition(booking.status, status)
    if (!validTransition) {
      return { success: false, error: `Cannot change status from ${booking.status} to ${status}` }
    }

    booking.status = status
    booking.updatedAt = new Date().toISOString()

    if (assignedEmployee) {
      booking.assignedEmployee = assignedEmployee
    }

    return { success: true, booking }
  }

  static validateBookingData(data: BookingFormData): { isValid: boolean; error?: string } {
    if (!data.customerName.trim()) {
      return { isValid: false, error: "Customer name is required" }
    }

    if (!data.customerEmail.trim() || !data.customerEmail.includes("@")) {
      return { isValid: false, error: "Valid email address is required" }
    }

    if (!data.customerPhone.trim()) {
      return { isValid: false, error: "Phone number is required" }
    }

    if (!data.vehicleMake.trim()) {
      return { isValid: false, error: "Vehicle make is required" }
    }

    if (!data.vehicleModel.trim()) {
      return { isValid: false, error: "Vehicle model is required" }
    }

    if (!data.preferredDate) {
      return { isValid: false, error: "Preferred date is required" }
    }

    if (!data.preferredTime) {
      return { isValid: false, error: "Preferred time is required" }
    }

    // Check if date is not in the past
    const selectedDate = new Date(data.preferredDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (selectedDate < today) {
      return { isValid: false, error: "Booking date cannot be in the past" }
    }

    return { isValid: true }
  }

  private static isValidStatusTransition(currentStatus: BookingStatus, newStatus: BookingStatus): boolean {
    const validTransitions: Record<BookingStatus, BookingStatus[]> = {
      pending: ["approved", "rejected"],
      approved: ["in-progress", "cancelled"],
      rejected: [], // Cannot change from rejected
      "in-progress": ["completed", "cancelled"],
      completed: [], // Cannot change from completed
      cancelled: [], // Cannot change from cancelled
    }

    return validTransitions[currentStatus]?.includes(newStatus) || false
  }

  static getStatusColor(status: BookingStatus): string {
    const colors: Record<BookingStatus, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
      "in-progress": "bg-blue-100 text-blue-800",
      completed: "bg-gray-100 text-gray-800",
      cancelled: "bg-gray-100 text-gray-800",
    }
    return colors[status]
  }

  static getStatusLabel(status: BookingStatus): string {
    const labels: Record<BookingStatus, string> = {
      pending: "Pending",
      approved: "Approved",
      rejected: "Rejected",
      "in-progress": "In Progress",
      completed: "Completed",
      cancelled: "Cancelled",
    }
    return labels[status]
  }
}
