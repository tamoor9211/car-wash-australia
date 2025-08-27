"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { TimesheetService, type WorkSession, type BreakPeriod } from "@/lib/timesheet"
import { AuthService } from "@/lib/auth"
import { EmployeeService } from "@/lib/employees"
import { Clock, Play, Square, Coffee, Utensils, Pause } from "lucide-react"

export function TimeClock() {
  const [currentSession, setCurrentSession] = useState<WorkSession | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [notes, setNotes] = useState("")
  const [breakType, setBreakType] = useState<BreakPeriod["type"]>("short")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const user = AuthService.getCurrentUser()
  const employee = user ? EmployeeService.getAllEmployees().find((emp) => emp.email === user.email) : null

  useEffect(() => {
    if (employee) {
      setCurrentSession(TimesheetService.getCurrentSession(employee.id))
    }

    // Update current time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [employee])

  const handleCheckIn = async () => {
    if (!employee) return

    setError("")
    setSuccess("")

    const result = TimesheetService.checkIn(
      employee.id,
      employee.hourlyRate,
      "Car Wash Australia - Main Location",
      notes,
    )

    if (result.success && result.session) {
      setCurrentSession(result.session)
      setSuccess("Successfully checked in!")
      setNotes("")
    } else {
      setError(result.error || "Failed to check in")
    }
  }

  const handleCheckOut = async () => {
    if (!employee) return

    setError("")
    setSuccess("")

    const result = TimesheetService.checkOut(employee.id, notes)

    if (result.success && result.session) {
      setCurrentSession(null)
      setSuccess("Successfully checked out!")
      setNotes("")
    } else {
      setError(result.error || "Failed to check out")
    }
  }

  const handleStartBreak = async () => {
    if (!employee) return

    setError("")
    setSuccess("")

    const result = TimesheetService.startBreak(employee.id, breakType, notes)

    if (result.success && result.session) {
      setCurrentSession(result.session)
      setSuccess(`Started ${breakType} break`)
      setNotes("")
    } else {
      setError(result.error || "Failed to start break")
    }
  }

  const handleEndBreak = async () => {
    if (!employee) return

    setError("")
    setSuccess("")

    const result = TimesheetService.endBreak(employee.id, notes)

    if (result.success && result.session) {
      setCurrentSession(result.session)
      setSuccess("Break ended")
      setNotes("")
    } else {
      setError(result.error || "Failed to end break")
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { weekday: "long", year: "numeric", month: "long", day: "numeric" })
  }

  const getCurrentWorkingTime = () => {
    if (!currentSession) return "0h 0m"

    const checkInTime = new Date(currentSession.checkIn)
    const now = new Date()
    const diffMs = now.getTime() - checkInTime.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

    return `${diffHours}h ${diffMinutes}m`
  }

  const getCurrentBreakTime = () => {
    if (!currentSession) return null

    const lastBreak = currentSession.breaks[currentSession.breaks.length - 1]
    if (!lastBreak || lastBreak.endTime) return null

    const breakStart = new Date(lastBreak.startTime)
    const now = new Date()
    const diffMs = now.getTime() - breakStart.getTime()
    const diffMinutes = Math.floor(diffMs / (1000 * 60))

    return { type: lastBreak.type, duration: diffMinutes }
  }

  const breakStatus = getCurrentBreakTime()
  const isOnBreak = breakStatus !== null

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
      {/* Current Time Display */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-serif">{formatTime(currentTime)}</CardTitle>
          <CardDescription className="text-lg">{formatDate(currentTime)}</CardDescription>
        </CardHeader>
      </Card>

      {/* Status Display */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Current Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentSession ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Status:</span>
                <Badge className="bg-green-100 text-green-800">
                  {isOnBreak ? `On ${breakStatus.type} break` : "Working"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Checked in at:</span>
                <span className="font-medium">{new Date(currentSession.checkIn).toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total time:</span>
                <span className="font-medium">{getCurrentWorkingTime()}</span>
              </div>
              {isOnBreak && (
                <div className="flex items-center justify-between">
                  <span>Break duration:</span>
                  <span className="font-medium">{TimesheetService.formatDuration(breakStatus.duration)}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span>Today's breaks:</span>
                <span className="font-medium">
                  {TimesheetService.formatDuration(
                    currentSession.breaks.reduce((sum, b) => sum + b.duration, 0) + (breakStatus?.duration || 0),
                  )}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <Badge variant="outline">Not checked in</Badge>
              <p className="text-sm text-muted-foreground mt-2">Click "Check In" to start your work day</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Messages */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {/* Action Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Time Clock Actions</CardTitle>
          <CardDescription>Record your work hours and breaks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Notes Input */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes about your shift or break..."
              rows={2}
            />
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {!currentSession ? (
              <Button onClick={handleCheckIn} className="h-12">
                <Play className="mr-2 h-5 w-5" />
                Check In
              </Button>
            ) : (
              <>
                {!isOnBreak ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="breakType">Break Type</Label>
                      <Select value={breakType} onValueChange={(value: BreakPeriod["type"]) => setBreakType(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="short">
                            <div className="flex items-center gap-2">
                              <Coffee className="h-4 w-4" />
                              Short Break
                            </div>
                          </SelectItem>
                          <SelectItem value="lunch">
                            <div className="flex items-center gap-2">
                              <Utensils className="h-4 w-4" />
                              Lunch Break
                            </div>
                          </SelectItem>
                          <SelectItem value="other">
                            <div className="flex items-center gap-2">
                              <Pause className="h-4 w-4" />
                              Other Break
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button onClick={handleStartBreak} variant="outline" className="h-12 bg-transparent">
                      <Pause className="mr-2 h-5 w-5" />
                      Start Break
                    </Button>
                  </>
                ) : (
                  <Button onClick={handleEndBreak} variant="outline" className="h-12 bg-transparent">
                    <Play className="mr-2 h-5 w-5" />
                    End Break
                  </Button>
                )}
                <Button onClick={handleCheckOut} variant="destructive" className="h-12">
                  <Square className="mr-2 h-5 w-5" />
                  Check Out
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
