"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Employee, EmployeeStatus } from "@/lib/employees"
import { MoreHorizontal, UserCheck, UserX, Clock, Trash2 } from "lucide-react"

interface EmployeeActionsProps {
  employee: Employee
  onStatusUpdate: (employeeId: string, newStatus: EmployeeStatus) => void
  onDelete: (employeeId: string) => void
}

export function EmployeeActions({ employee, onStatusUpdate, onDelete }: EmployeeActionsProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const getAvailableStatusActions = (currentStatus: EmployeeStatus) => {
    switch (currentStatus) {
      case "active":
        return [
          { status: "inactive", label: "Mark Inactive", icon: UserX, color: "text-gray-600" },
          { status: "on-leave", label: "Mark On Leave", icon: Clock, color: "text-yellow-600" },
        ]
      case "inactive":
        return [{ status: "active", label: "Mark Active", icon: UserCheck, color: "text-green-600" }]
      case "on-leave":
        return [
          { status: "active", label: "Return from Leave", icon: UserCheck, color: "text-green-600" },
          { status: "inactive", label: "Mark Inactive", icon: UserX, color: "text-gray-600" },
        ]
      case "terminated":
        return [] // No status changes allowed for terminated employees
      default:
        return []
    }
  }

  const handleStatusChange = (newStatus: EmployeeStatus) => {
    onStatusUpdate(employee.id, newStatus)
  }

  const handleDelete = () => {
    onDelete(employee.id)
    setShowDeleteDialog(false)
  }

  const availableActions = getAvailableStatusActions(employee.status)
  const canDelete = employee.status !== "active" // Only allow deletion of non-active employees

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {availableActions.map((action) => {
            const Icon = action.icon
            return (
              <DropdownMenuItem
                key={action.status}
                onClick={() => handleStatusChange(action.status as EmployeeStatus)}
                className={action.color}
              >
                <Icon className="mr-2 h-4 w-4" />
                {action.label}
              </DropdownMenuItem>
            )
          })}
          {availableActions.length > 0 && canDelete && <DropdownMenuSeparator />}
          {canDelete && (
            <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-red-600">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Employee
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Employee</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {employee.firstName} {employee.lastName}? This action cannot be undone and
              will permanently remove all employee records.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete Employee
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
