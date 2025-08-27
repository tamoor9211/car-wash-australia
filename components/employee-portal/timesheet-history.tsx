"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TimesheetService, type WorkSession, type TimesheetSummary } from "@/lib/timesheet"
import { AuthService } from "@/lib/auth"
import { EmployeeService } from "@/lib/employees"
import { Calendar, Clock, DollarSign, Coffee } from "lucide-react"

export function TimesheetHistory() {
  const [workSessions, setWorkSessions] = useState<WorkSession[]>([])
  const [weeklySummary, setWeeklySummary] = useState<TimesheetSummary | null>(null)

  const user = AuthService.getCurrentUser()
  const employee = user ? EmployeeService.getAllEmployees().find((emp) => emp.email === user.email) : null

  useEffect(() => {
    if (employee) {
      // Get recent work sessions
      const sessions = TimesheetService.getEmployeeWorkSessions(employee.id, 10)
      setWorkSessions(sessions)

      // Get current week summary
      const today = new Date()
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay()) // Start of week (Sunday)
      const summary = TimesheetService.getWeeklySummary(employee.id, weekStart.toISOString().split("T")[0])
      setWeeklySummary(summary)
    }
  }, [employee])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const getStatusBadge = (status: WorkSession["status"]) => {
    if (status === "active") {
      return <Badge className="bg-blue-100 text-blue-800">Active</Badge>
    }
    return <Badge className="bg-gray-100 text-gray-800">Completed</Badge>
  }

  if (!employee) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-center text-muted-foreground">Employee information not found</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Weekly Summary */}
      {weeklySummary && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-2xl font-bold">{TimesheetService.formatHours(weeklySummary.netHours)}</p>
                  <p className="text-sm text-muted-foreground">Net Hours This Week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-2xl font-bold">{weeklySummary.sessionsCount}</p>
                  <p className="text-sm text-muted-foreground">Work Sessions</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Coffee className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-2xl font-bold">
                    {TimesheetService.formatDuration(weeklySummary.totalBreakMinutes)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Breaks</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-2xl font-bold">${weeklySummary.grossPay.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Gross Pay</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent Work Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Recent Work Sessions</CardTitle>
          <CardDescription>Your recent check-ins, breaks, and work hours</CardDescription>
        </CardHeader>
        <CardContent>
          {workSessions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No work sessions recorded yet</p>
              <p className="text-sm">Start by checking in to record your first session</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Breaks</TableHead>
                    <TableHead>Net Hours</TableHead>
                    <TableHead>Gross Pay</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workSessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{formatDate(session.date)}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{formatTime(session.checkIn)}</p>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{session.checkOut ? formatTime(session.checkOut) : "In Progress"}</p>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{session.breaks.length} breaks</p>
                          <p className="text-sm text-muted-foreground">
                            {TimesheetService.formatDuration(session.totalBreakMinutes)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{TimesheetService.formatHours(session.netHours)}</p>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">${session.grossPay.toFixed(2)}</p>
                      </TableCell>
                      <TableCell>{getStatusBadge(session.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
