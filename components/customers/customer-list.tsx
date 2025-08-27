"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CustomerService, type Customer, type ActivityLevel } from "@/lib/customers"
import { Search, Eye, Mail, Phone, MapPin, DollarSign } from "lucide-react"
import { CustomerDetails } from "./customer-details"

export function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>(CustomerService.getAllCustomers())
  const [searchTerm, setSearchTerm] = useState("")
  const [activityFilter, setActivityFilter] = useState<ActivityLevel | "all">("all")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)

    const matchesActivity = activityFilter === "all" || customer.activityLevel === activityFilter

    return matchesSearch && matchesActivity
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getDaysSinceLastBooking = (lastBookingDate?: string) => {
    if (!lastBookingDate) return "Never"
    const days = Math.floor((Date.now() - new Date(lastBookingDate).getTime()) / (1000 * 60 * 60 * 24))
    if (days === 0) return "Today"
    if (days === 1) return "Yesterday"
    return `${days} days ago`
  }

  return (
    <div className="space-y-6">
      <Card className="bg-white shadow-sm border-gray-200">
        <CardHeader>
          <CardTitle className="text-2xl font-serif cursor-pointer">Customer Management</CardTitle>
          <CardDescription>Track customer activity, engagement, and send targeted promotions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-4 rounded-lg border mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 cursor-pointer" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 cursor-pointer bg-white"
                />
              </div>
              <Select value={activityFilter} onValueChange={(value: ActivityLevel | "all") => setActivityFilter(value)}>
                <SelectTrigger className="w-full sm:w-48 cursor-pointer bg-white">
                  <SelectValue placeholder="Filter by activity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="cursor-pointer">
                    All Activity Levels
                  </SelectItem>
                  <SelectItem value="high" className="cursor-pointer">
                    High Activity
                  </SelectItem>
                  <SelectItem value="medium" className="cursor-pointer">
                    Medium Activity
                  </SelectItem>
                  <SelectItem value="low" className="cursor-pointer">
                    Low Activity
                  </SelectItem>
                  <SelectItem value="inactive" className="cursor-pointer">
                    Inactive
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-white shadow-sm border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">High Activity</span>
                </div>
                <p className="text-2xl font-bold mt-1">{customers.filter((c) => c.activityLevel === "high").length}</p>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">Medium Activity</span>
                </div>
                <p className="text-2xl font-bold mt-1">
                  {customers.filter((c) => c.activityLevel === "medium").length}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm font-medium">Low Activity</span>
                </div>
                <p className="text-2xl font-bold mt-1">{customers.filter((c) => c.activityLevel === "low").length}</p>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-sm border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 cursor-pointer">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span className="text-sm font-medium">Inactive</span>
                </div>
                <p className="text-2xl font-bold mt-1">
                  {customers.filter((c) => c.activityLevel === "inactive").length}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-md border bg-white shadow-sm">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="cursor-pointer">Customer</TableHead>
                  <TableHead className="cursor-pointer">Contact</TableHead>
                  <TableHead className="cursor-pointer">Activity Level</TableHead>
                  <TableHead className="cursor-pointer">Bookings</TableHead>
                  <TableHead className="cursor-pointer">Total Spent</TableHead>
                  <TableHead className="cursor-pointer">Last Booking</TableHead>
                  <TableHead className="cursor-pointer">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No customers found matching your criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCustomers.map((customer) => (
                    <TableRow key={customer.id} className="hover:bg-gray-50 cursor-pointer">
                      <TableCell>
                        <div>
                          <p className="font-medium">{customer.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Member since {formatDate(customer.registrationDate)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            <span>{customer.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            <span>{customer.phone}</span>
                          </div>
                          {customer.address && (
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-3 w-3 text-muted-foreground" />
                              <span className="truncate max-w-32">{customer.address}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={CustomerService.getActivityLevelColor(customer.activityLevel)}>
                          {CustomerService.getActivityLevelLabel(customer.activityLevel)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{customer.totalBookings}</p>
                          <p className="text-sm text-muted-foreground">{customer.cancelledBookings} cancelled</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{customer.totalSpent}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {customer.lastBookingDate ? formatDate(customer.lastBookingDate) : "Never"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {getDaysSinceLastBooking(customer.lastBookingDate)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedCustomer(customer)}
                          className="cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Customer Details Modal */}
      {selectedCustomer && <CustomerDetails customer={selectedCustomer} onClose={() => setSelectedCustomer(null)} />}
    </div>
  )
}
