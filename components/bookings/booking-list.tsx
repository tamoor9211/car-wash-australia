"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BookingService, serviceTypes, type Booking, type BookingStatus } from "@/lib/bookings"
import { Search, Filter, Eye, CheckCircle, XCircle, Play, Square } from "lucide-react"
import { BookingActions } from "./booking-actions"
import { BookingDetails } from "./booking-details"

export function BookingList() {
  const [bookings, setBookings] = useState<Booking[]>(BookingService.getAllBookings())
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all")
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)

  const handleStatusUpdate = (bookingId: string, newStatus: BookingStatus, assignedEmployee?: string) => {
    const result = BookingService.updateBookingStatus(bookingId, newStatus, assignedEmployee)
    if (result.success) {
      setBookings(BookingService.getAllBookings())
    }
  }

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicleMake.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || booking.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: BookingStatus) => {
    switch (status) {
      case "pending":
        return <Filter className="h-4 w-4" />
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      case "in-progress":
        return <Play className="h-4 w-4" />
      case "completed":
        return <Square className="h-4 w-4" />
      default:
        return <Filter className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white shadow-sm border-gray-200">
        <CardHeader>
          <CardTitle className="text-2xl font-serif cursor-pointer">Booking Management</CardTitle>
          <CardDescription>Manage all car wash bookings and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-4 rounded-lg border mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 cursor-pointer" />
                <Input
                  placeholder="Search by customer name, email, or vehicle..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 cursor-pointer bg-white"
                />
              </div>
              <Select value={statusFilter} onValueChange={(value: BookingStatus | "all") => setStatusFilter(value)}>
                <SelectTrigger className="w-full sm:w-48 cursor-pointer bg-white">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="cursor-pointer">
                    All Status
                  </SelectItem>
                  <SelectItem value="pending" className="cursor-pointer">
                    Pending
                  </SelectItem>
                  <SelectItem value="approved" className="cursor-pointer">
                    Approved
                  </SelectItem>
                  <SelectItem value="rejected" className="cursor-pointer">
                    Rejected
                  </SelectItem>
                  <SelectItem value="in-progress" className="cursor-pointer">
                    In Progress
                  </SelectItem>
                  <SelectItem value="completed" className="cursor-pointer">
                    Completed
                  </SelectItem>
                  <SelectItem value="cancelled" className="cursor-pointer">
                    Cancelled
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border bg-white shadow-sm">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="cursor-pointer">Customer</TableHead>
                  <TableHead className="cursor-pointer">Service</TableHead>
                  <TableHead className="cursor-pointer">Vehicle</TableHead>
                  <TableHead className="cursor-pointer">Date & Time</TableHead>
                  <TableHead className="cursor-pointer">Status</TableHead>
                  <TableHead className="cursor-pointer">Price</TableHead>
                  <TableHead className="cursor-pointer">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No bookings found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBookings.map((booking) => (
                    <TableRow key={booking.id} className="hover:bg-gray-50 cursor-pointer">
                      <TableCell>
                        <div>
                          <p className="font-medium">{booking.customerName}</p>
                          <p className="text-sm text-muted-foreground">{booking.customerEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{serviceTypes[booking.serviceType].name}</p>
                          <p className="text-sm text-muted-foreground">{booking.estimatedDuration} min</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {booking.vehicleMake} {booking.vehicleModel}
                          </p>
                          <p className="text-sm text-muted-foreground capitalize">{booking.vehicleType}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{new Date(booking.preferredDate).toLocaleDateString()}</p>
                          <p className="text-sm text-muted-foreground">{booking.preferredTime}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={BookingService.getStatusColor(booking.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(booking.status)}
                            {BookingService.getStatusLabel(booking.status)}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">${booking.price}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedBooking(booking)}
                            className="cursor-pointer"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <BookingActions booking={booking} onStatusUpdate={handleStatusUpdate} />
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

      {/* Booking Details Modal */}
      {selectedBooking && (
        <BookingDetails
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onStatusUpdate={handleStatusUpdate}
        />
      )}
    </div>
  )
}
