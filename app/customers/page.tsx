"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { CustomerList } from "@/components/customers/customer-list"
import { PromotionalEmailForm } from "@/components/customers/promotional-email-form"
import { CustomerService } from "@/lib/customers"
import { Mail, Users, DollarSign, TrendingUp } from "lucide-react"

export default function CustomersPage() {
  const [showEmailForm, setShowEmailForm] = useState(false)

  const stats = CustomerService.getCustomerStats()

  const handleEmailSuccess = () => {
    setShowEmailForm(false)
  }

  return (
    <DashboardLayout allowedRoles={["admin", "manager"]}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-serif font-bold">Customer Management</h1>
            <p className="text-muted-foreground">Track customer activity and send targeted promotions</p>
          </div>
          <Button onClick={() => setShowEmailForm(true)}>
            <Mail className="mr-2 h-4 w-4" />
            Send Promotion
          </Button>
        </div>

        {/* Customer Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">{stats.marketingOptIns} opted in for marketing</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">${stats.averageSpent.toFixed(2)} average per customer</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalBookings}</div>
              <p className="text-xs text-muted-foreground">
                {(stats.totalBookings / stats.total).toFixed(1)} average per customer
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Activity</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activityBreakdown.high}</div>
              <p className="text-xs text-muted-foreground">
                {((stats.activityBreakdown.high / stats.total) * 100).toFixed(1)}% of customers
              </p>
            </CardContent>
          </Card>
        </div>

        <CustomerList />

        {/* Promotional Email Dialog */}
        <Dialog open={showEmailForm} onOpenChange={setShowEmailForm}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <PromotionalEmailForm onSuccess={handleEmailSuccess} onCancel={() => setShowEmailForm(false)} />
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
