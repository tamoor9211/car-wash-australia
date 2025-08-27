import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TimesheetHistory } from "@/components/employee-portal/timesheet-history"

export default function EmployeeTimesheetPage() {
  return (
    <DashboardLayout allowedRoles={["employee"]}>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-serif font-bold">Timesheet</h1>
          <p className="text-muted-foreground">View your work hours, breaks, and pay calculations</p>
        </div>

        <TimesheetHistory />
      </div>
    </DashboardLayout>
  )
}
