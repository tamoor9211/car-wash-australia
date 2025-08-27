// Customer management system with activity tracking and promotional features

export type ActivityLevel = "high" | "medium" | "low" | "inactive"

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address?: string
  registrationDate: string
  lastBookingDate?: string
  totalBookings: number
  totalSpent: number
  cancelledBookings: number
  activityLevel: ActivityLevel
  preferredServices: string[]
  notes?: string
  marketingOptIn: boolean
}

export interface CustomerActivity {
  customerId: string
  bookingId: string
  date: string
  serviceType: string
  amount: number
  status: "completed" | "cancelled" | "no-show"
}

// Mock customer data
export const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+61 400 123 456",
    address: "123 Main St, Sydney NSW 2000",
    registrationDate: "2023-06-15T00:00:00Z",
    lastBookingDate: "2024-01-14T00:00:00Z",
    totalBookings: 12,
    totalSpent: 540,
    cancelledBookings: 1,
    activityLevel: "high",
    preferredServices: ["premium", "deluxe"],
    notes: "VIP customer, prefers weekend appointments",
    marketingOptIn: true,
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+61 400 789 012",
    address: "456 Oak Ave, Melbourne VIC 3000",
    registrationDate: "2023-08-22T00:00:00Z",
    lastBookingDate: "2024-01-10T00:00:00Z",
    totalBookings: 8,
    totalSpent: 320,
    cancelledBookings: 0,
    activityLevel: "medium",
    preferredServices: ["basic", "premium"],
    marketingOptIn: true,
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike.johnson@email.com",
    phone: "+61 400 345 678",
    address: "789 Pine Rd, Brisbane QLD 4000",
    registrationDate: "2023-04-10T00:00:00Z",
    lastBookingDate: "2024-01-15T00:00:00Z",
    totalBookings: 15,
    totalSpent: 825,
    cancelledBookings: 2,
    activityLevel: "high",
    preferredServices: ["deluxe", "full-detail"],
    notes: "Owns multiple vehicles, bulk service discounts applied",
    marketingOptIn: true,
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    phone: "+61 400 567 890",
    address: "321 Elm St, Perth WA 6000",
    registrationDate: "2023-09-05T00:00:00Z",
    lastBookingDate: "2023-12-20T00:00:00Z",
    totalBookings: 4,
    totalSpent: 180,
    cancelledBookings: 1,
    activityLevel: "low",
    preferredServices: ["basic"],
    marketingOptIn: false,
  },
  {
    id: "5",
    name: "David Lee",
    email: "david.lee@email.com",
    phone: "+61 400 234 567",
    registrationDate: "2023-03-18T00:00:00Z",
    lastBookingDate: "2023-08-15T00:00:00Z",
    totalBookings: 2,
    totalSpent: 90,
    cancelledBookings: 0,
    activityLevel: "inactive",
    preferredServices: ["premium"],
    notes: "Has not booked in over 4 months",
    marketingOptIn: true,
  },
  {
    id: "6",
    name: "Lisa Brown",
    email: "lisa.brown@email.com",
    phone: "+61 400 678 901",
    address: "654 Maple Dr, Adelaide SA 5000",
    registrationDate: "2023-07-12T00:00:00Z",
    lastBookingDate: "2024-01-08T00:00:00Z",
    totalBookings: 6,
    totalSpent: 270,
    cancelledBookings: 0,
    activityLevel: "medium",
    preferredServices: ["basic", "premium"],
    marketingOptIn: true,
  },
  {
    id: "7",
    name: "Tom Anderson",
    email: "tom.anderson@email.com",
    phone: "+61 400 890 123",
    registrationDate: "2023-11-20T00:00:00Z",
    lastBookingDate: "2024-01-12T00:00:00Z",
    totalBookings: 3,
    totalSpent: 135,
    cancelledBookings: 0,
    activityLevel: "low",
    preferredServices: ["premium"],
    marketingOptIn: true,
  },
]

export interface PromotionalEmail {
  id: string
  subject: string
  content: string
  targetAudience: {
    activityLevels: ActivityLevel[]
    minSpent?: number
    maxSpent?: number
    lastBookingDays?: number
  }
  sentDate: string
  recipientCount: number
}

export class CustomerService {
  private static customers: Customer[] = [...mockCustomers]

  static getAllCustomers(): Customer[] {
    return this.customers.sort(
      (a, b) => new Date(b.lastBookingDate || 0).getTime() - new Date(a.lastBookingDate || 0).getTime(),
    )
  }

  static getCustomerById(id: string): Customer | undefined {
    return this.customers.find((customer) => customer.id === id)
  }

  static getCustomersByActivityLevel(level: ActivityLevel): Customer[] {
    return this.customers.filter((customer) => customer.activityLevel === level)
  }

  static searchCustomers(query: string): Customer[] {
    const lowercaseQuery = query.toLowerCase()
    return this.customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(lowercaseQuery) ||
        customer.email.toLowerCase().includes(lowercaseQuery) ||
        customer.phone.includes(query),
    )
  }

  static getCustomerStats() {
    const total = this.customers.length
    const activityBreakdown = {
      high: this.customers.filter((c) => c.activityLevel === "high").length,
      medium: this.customers.filter((c) => c.activityLevel === "medium").length,
      low: this.customers.filter((c) => c.activityLevel === "low").length,
      inactive: this.customers.filter((c) => c.activityLevel === "inactive").length,
    }

    const totalRevenue = this.customers.reduce((sum, customer) => sum + customer.totalSpent, 0)
    const averageSpent = totalRevenue / total
    const totalBookings = this.customers.reduce((sum, customer) => sum + customer.totalBookings, 0)

    return {
      total,
      activityBreakdown,
      totalRevenue,
      averageSpent,
      totalBookings,
      marketingOptIns: this.customers.filter((c) => c.marketingOptIn).length,
    }
  }

  static getActivityLevelColor(level: ActivityLevel): string {
    const colors: Record<ActivityLevel, string> = {
      high: "bg-green-100 text-green-800",
      medium: "bg-blue-100 text-blue-800",
      low: "bg-yellow-100 text-yellow-800",
      inactive: "bg-gray-100 text-gray-800",
    }
    return colors[level]
  }

  static getActivityLevelLabel(level: ActivityLevel): string {
    const labels: Record<ActivityLevel, string> = {
      high: "High Activity",
      medium: "Medium Activity",
      low: "Low Activity",
      inactive: "Inactive",
    }
    return labels[level]
  }

  static calculateActivityLevel(customer: Customer): ActivityLevel {
    const daysSinceLastBooking = customer.lastBookingDate
      ? Math.floor((Date.now() - new Date(customer.lastBookingDate).getTime()) / (1000 * 60 * 60 * 24))
      : 999

    const bookingFrequency = customer.totalBookings / 12 // bookings per month (assuming 12 months)

    if (bookingFrequency >= 1 && daysSinceLastBooking <= 30) {
      return "high"
    } else if (bookingFrequency >= 0.5 && daysSinceLastBooking <= 60) {
      return "medium"
    } else if (daysSinceLastBooking <= 120) {
      return "low"
    } else {
      return "inactive"
    }
  }

  static updateCustomer(
    id: string,
    updates: Partial<Customer>,
  ): { success: boolean; customer?: Customer; error?: string } {
    const customerIndex = this.customers.findIndex((c) => c.id === id)
    if (customerIndex === -1) {
      return { success: false, error: "Customer not found" }
    }

    this.customers[customerIndex] = { ...this.customers[customerIndex], ...updates }
    return { success: true, customer: this.customers[customerIndex] }
  }

  static sendPromotionalEmail(email: PromotionalEmail): { success: boolean; recipientCount: number; error?: string } {
    // Filter customers based on target audience criteria
    const targetCustomers = this.customers.filter((customer) => {
      // Check activity level
      if (!email.targetAudience.activityLevels.includes(customer.activityLevel)) {
        return false
      }

      // Check spending range
      if (email.targetAudience.minSpent && customer.totalSpent < email.targetAudience.minSpent) {
        return false
      }
      if (email.targetAudience.maxSpent && customer.totalSpent > email.targetAudience.maxSpent) {
        return false
      }

      // Check last booking days
      if (email.targetAudience.lastBookingDays && customer.lastBookingDate) {
        const daysSinceLastBooking = Math.floor(
          (Date.now() - new Date(customer.lastBookingDate).getTime()) / (1000 * 60 * 60 * 24),
        )
        if (daysSinceLastBooking > email.targetAudience.lastBookingDays) {
          return false
        }
      }

      // Only send to customers who opted in for marketing
      return customer.marketingOptIn
    })

    // Mock sending email (in real app, would integrate with email service)
    console.log(`Sending promotional email to ${targetCustomers.length} customers:`, {
      subject: email.subject,
      recipients: targetCustomers.map((c) => c.email),
    })

    return {
      success: true,
      recipientCount: targetCustomers.length,
    }
  }
}
