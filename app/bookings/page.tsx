"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { BookingList } from "@/components/bookings/booking-list"
import { BookingForm } from "@/components/bookings/booking-form"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Plus } from "lucide-react"

export default function BookingsPage() {
  const [showNewBookingForm, setShowNewBookingForm] = useState(false)

  const handleBookingSuccess = () => {
    setShowNewBookingForm(false)
    // Refresh the booking list by re-rendering the component
    window.location.reload()
  }

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-serif font-bold">Bookings</h1>
            <p className="text-muted-foreground">Manage car wash bookings and appointments</p>
          </div>
          <Button onClick={() => setShowNewBookingForm(true)} className="cursor-pointer">
            <Plus className="mr-2 h-4 w-4" />
            New Booking
          </Button>
        </div>

        <BookingList />

        {/* New Booking Dialog */}
        <Dialog open={showNewBookingForm} onOpenChange={setShowNewBookingForm}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
            <BookingForm onSuccess={handleBookingSuccess} onCancel={() => setShowNewBookingForm(false)} />
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
