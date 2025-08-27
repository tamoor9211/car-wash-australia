"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import type { Booking, BookingStatus } from "@/lib/bookings"
import { MoreHorizontal, CheckCircle, XCircle, Play, Square, UserCheck } from "lucide-react"

interface BookingActionsProps {
  booking: Booking
  onStatusUpdate: (bookingId: string, newStatus: BookingStatus, assignedEmployee?: string) => void
}

// Mock employees for assignment
const mockEmployees = [
  { id: "1", name: "Mike Wilson" },
  { id: "2", name: "Sarah Davis" },
  { id: "3", name: "Tom Brown" },
  { id: "4", name: "Lisa Johnson" },
]

export function BookingActions({ booking, onStatusUpdate }: BookingActionsProps) {
  const [showAssignDialog, setShowAssignDialog] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState("")

  const getAvailableActions = (status: BookingStatus) => {
    switch (status) {
      case "pending":
        return [
          { action: "approved", label: "Approve", icon: CheckCircle, color: "text-green-600" },
          { action: "rejected", label: "Reject", icon: XCircle, color: "text-red-600" },
        ]
      case "approved":
        return [
          { action: "in-progress", label: "Start Work", icon: Play, color: "text-blue-600" },
          { action: "cancelled", label: "Cancel", icon: XCircle, color: "text-red-600" },
        ]
      case "in-progress":
        return [
          { action: "completed", label: "Complete", icon: Square, color: "text-gray-600" },
          { action: "cancelled", label: "Cancel", icon: XCircle, color: "text-red-600" },
        ]
      default:
        return []
    }
  }

  const handleAction = (action: BookingStatus) => {
    if (action === "approved" || action === "in-progress") {
      setShowAssignDialog(true)
    } else {
      onStatusUpdate(booking.id, action)
    }
  }

  const handleAssignAndUpdate = () => {
    if (selectedEmployee) {
      const newStatus = booking.status === "pending" ? "approved" : "in-progress"
      onStatusUpdate(booking.id, newStatus as BookingStatus, selectedEmployee)
      setShowAssignDialog(false)
      setSelectedEmployee("")
    }
  }

  const availableActions = getAvailableActions(booking.status)

  if (availableActions.length === 0) {
    return null
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="cursor-pointer">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-white">
          {availableActions.map((actionItem) => {
            const Icon = actionItem.icon
            return (
              <DropdownMenuItem
                key={actionItem.action}
                onClick={() => handleAction(actionItem.action as BookingStatus)}
                className={`${actionItem.color} cursor-pointer`}
              >
                <Icon className="mr-2 h-4 w-4" />
                {actionItem.label}
              </DropdownMenuItem>
            )
          })}
          {booking.status === "approved" && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setShowAssignDialog(true)} className="cursor-pointer">
                <UserCheck className="mr-2 h-4 w-4" />
                Assign Employee
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Employee Assignment Dialog */}
      <Dialog open={showAssignDialog} onOpenChange={setShowAssignDialog}>
        <DialogContent className="bg-white">
          <DialogHeader>
            <DialogTitle>Assign Employee</DialogTitle>
            <DialogDescription>Select an employee to assign to this booking and update its status.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="employee">Employee</Label>
              <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                <SelectTrigger className="cursor-pointer">
                  <SelectValue placeholder="Select an employee" />
                </SelectTrigger>
                <SelectContent>
                  {mockEmployees.map((employee) => (
                    <SelectItem key={employee.id} value={employee.name} className="cursor-pointer">
                      {employee.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAssignDialog(false)} className="cursor-pointer">
              Cancel
            </Button>
            <Button onClick={handleAssignAndUpdate} disabled={!selectedEmployee} className="cursor-pointer">
              Assign & Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
