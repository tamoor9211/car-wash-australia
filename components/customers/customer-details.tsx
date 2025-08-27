"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { type Customer, CustomerService } from "@/lib/customers"
import { mockBookings } from "@/lib/bookings"
import { Calendar, Mail, Phone, MapPin, DollarSign, FileText, TrendingUp, Star, MessageSquare } from "lucide-react"

interface CustomerDetailsProps {
  customer: Customer
  onClose: () => void
}

export function CustomerDetails({ customer, onClose }: CustomerDetailsProps) {
  // Get customer's booking history (mock data)
  const customerBookings = mockBookings.filter((booking) => booking.customerEmail === customer.email)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getDaysSinceRegistration = () => {
    const days = Math.floor((Date.now() - new Date(customer.registrationDate).getTime()) / (1000 * 60 * 60 * 24))
    return days
  }

  const getAverageSpentPerBooking = () => {
    return customer.totalBookings > 0 ? (customer.totalSpent / customer.totalBookings).toFixed(2) : "0.00"
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Customer Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Customer Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold">{customer.name}</h2>
              <p className="text-muted-foreground">Customer since {formatDate(customer.registrationDate)}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={CustomerService.getActivityLevelColor(customer.activityLevel)}>
                {CustomerService.getActivityLevelLabel(customer.activityLevel)}
              </Badge>
              {customer.marketingOptIn && (
                <Badge variant="outline">
                  <Mail className="h-3 w-3 mr-1" />
                  Marketing Opt-in
                </Badge>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{customer.email}</p>
                    <p className="text-sm text-muted-foreground">Email Address</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{customer.phone}</p>
                    <p className="text-sm text-muted-foreground">Phone Number</p>
                  </div>
                </div>
              </div>
              {customer.address && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{customer.address}</p>
                    <p className="text-sm text-muted-foreground">Address</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Activity Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-2xl font-bold">{customer.totalBookings}</p>
                    <p className="text-sm text-muted-foreground">Total Bookings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-2xl font-bold">${customer.totalSpent}</p>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-2xl font-bold">${getAverageSpentPerBooking()}</p>
                    <p className="text-sm text-muted-foreground">Avg per Booking</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-2xl font-bold">{getDaysSinceRegistration()}</p>
                    <p className="text-sm text-muted-foreground">Days as Customer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preferred Services */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Preferred Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {customer.preferredServices.map((service) => (
                  <Badge key={service} variant="secondary">
                    {service.charAt(0).toUpperCase() + service.slice(1).replace("-", " ")}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Booking History */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Booking History</CardTitle>
            </CardHeader>
            <CardContent>
              {customerBookings.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No booking history available</p>
              ) : (
                <div className="space-y-4">
                  {customerBookings.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{booking.serviceType.replace("-", " ")}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(booking.preferredDate)} at {booking.preferredTime}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${booking.price}</p>
                        <Badge className="text-xs" variant={booking.status === "completed" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notes */}
          {customer.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Customer Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <p className="text-sm">{customer.notes}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button>
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Message
            </Button>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Send Promotion
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
