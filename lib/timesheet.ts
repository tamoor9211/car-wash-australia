// Timesheet and time tracking system for employees

export type TimeEntryType = "check-in" | "check-out" | "break-start" | "break-end"

export interface TimeEntry {
  id: string
  employeeId: string
  type: TimeEntryType
  timestamp: string
  notes?: string
  location?: string // GPS or manual location entry
}

export interface WorkSession {
  id: string
  employeeId: string
  date: string
  checkIn: string
  checkOut?: string
  breaks: BreakPeriod[]
  totalHours: number
  totalBreakMinutes: number
  netHours: number // Total hours minus breaks
  hourlyRate: number
  grossPay: number
  status: "active" | "completed"
  notes?: string
}

export interface BreakPeriod {
  id: string
  startTime: string
  endTime?: string
  duration: number // in minutes
  type: "lunch" | "short" | "other"
}

// Mock timesheet data
export const mockTimeEntries: TimeEntry[] = [
  {
    id: "1",
    employeeId: "3", // Mike Wilson
    type: "check-in",
    timestamp: "2024-01-15T08:00:00Z",
    location: "Car Wash Australia - Main Location",
  },
  {
    id: "2",
    employeeId: "3",
    type: "break-start",
    timestamp: "2024-01-15T12:00:00Z",
    notes: "Lunch break",
  },
  {
    id: "3",
    employeeId: "3",
    type: "break-end",
    timestamp: "2024-01-15T12:30:00Z",
  },
  {
    id: "4",
    employeeId: "3",
    type: "check-out",
    timestamp: "2024-01-15T17:00:00Z",
  },
]

export const mockWorkSessions: WorkSession[] = [
  {
    id: "1",
    employeeId: "3",
    date: "2024-01-15",
    checkIn: "2024-01-15T08:00:00Z",
    checkOut: "2024-01-15T17:00:00Z",
    breaks: [
      {
        id: "1",
        startTime: "2024-01-15T12:00:00Z",
        endTime: "2024-01-15T12:30:00Z",
        duration: 30,
        type: "lunch",
      },
    ],
    totalHours: 9,
    totalBreakMinutes: 30,
    netHours: 8.5,
    hourlyRate: 25.5,
    grossPay: 216.75,
    status: "completed",
  },
  {
    id: "2",
    employeeId: "3",
    date: "2024-01-14",
    checkIn: "2024-01-14T08:30:00Z",
    checkOut: "2024-01-14T16:30:00Z",
    breaks: [
      {
        id: "2",
        startTime: "2024-01-14T12:15:00Z",
        endTime: "2024-01-14T12:45:00Z",
        duration: 30,
        type: "lunch",
      },
      {
        id: "3",
        startTime: "2024-01-14T15:00:00Z",
        endTime: "2024-01-14T15:15:00Z",
        duration: 15,
        type: "short",
      },
    ],
    totalHours: 8,
    totalBreakMinutes: 45,
    netHours: 7.25,
    hourlyRate: 25.5,
    grossPay: 184.875,
    status: "completed",
  },
]

export interface TimesheetSummary {
  employeeId: string
  weekStart: string
  weekEnd: string
  totalHours: number
  totalBreakMinutes: number
  netHours: number
  grossPay: number
  sessionsCount: number
}

export class TimesheetService {
  private static timeEntries: TimeEntry[] = [...mockTimeEntries]
  private static workSessions: WorkSession[] = [...mockWorkSessions]

  static getCurrentSession(employeeId: string): WorkSession | null {
    return this.workSessions.find((session) => session.employeeId === employeeId && session.status === "active") || null
  }

  static checkIn(
    employeeId: string,
    hourlyRate: number,
    location?: string,
    notes?: string,
  ): { success: boolean; session?: WorkSession; error?: string } {
    // Check if employee is already checked in
    const activeSession = this.getCurrentSession(employeeId)
    if (activeSession) {
      return { success: false, error: "You are already checked in. Please check out first." }
    }

    const now = new Date().toISOString()
    const today = new Date().toISOString().split("T")[0]

    // Create time entry
    const timeEntry: TimeEntry = {
      id: Date.now().toString(),
      employeeId,
      type: "check-in",
      timestamp: now,
      location,
      notes,
    }

    // Create work session
    const workSession: WorkSession = {
      id: Date.now().toString(),
      employeeId,
      date: today,
      checkIn: now,
      breaks: [],
      totalHours: 0,
      totalBreakMinutes: 0,
      netHours: 0,
      hourlyRate,
      grossPay: 0,
      status: "active",
      notes,
    }

    this.timeEntries.push(timeEntry)
    this.workSessions.push(workSession)

    return { success: true, session: workSession }
  }

  static checkOut(employeeId: string, notes?: string): { success: boolean; session?: WorkSession; error?: string } {
    const activeSession = this.getCurrentSession(employeeId)
    if (!activeSession) {
      return { success: false, error: "You are not currently checked in." }
    }

    // Check if employee is currently on break
    const lastBreak = activeSession.breaks[activeSession.breaks.length - 1]
    if (lastBreak && !lastBreak.endTime) {
      return { success: false, error: "Please end your current break before checking out." }
    }

    const now = new Date().toISOString()

    // Create time entry
    const timeEntry: TimeEntry = {
      id: Date.now().toString(),
      employeeId,
      type: "check-out",
      timestamp: now,
      notes,
    }

    // Update work session
    activeSession.checkOut = now
    activeSession.status = "completed"
    if (notes) activeSession.notes = notes

    // Calculate hours and pay
    this.calculateSessionTotals(activeSession)

    this.timeEntries.push(timeEntry)

    return { success: true, session: activeSession }
  }

  static startBreak(
    employeeId: string,
    type: BreakPeriod["type"] = "short",
    notes?: string,
  ): { success: boolean; session?: WorkSession; error?: string } {
    const activeSession = this.getCurrentSession(employeeId)
    if (!activeSession) {
      return { success: false, error: "You must be checked in to start a break." }
    }

    // Check if already on break
    const lastBreak = activeSession.breaks[activeSession.breaks.length - 1]
    if (lastBreak && !lastBreak.endTime) {
      return { success: false, error: "You are already on a break." }
    }

    const now = new Date().toISOString()

    // Create time entry
    const timeEntry: TimeEntry = {
      id: Date.now().toString(),
      employeeId,
      type: "break-start",
      timestamp: now,
      notes,
    }

    // Add break to session
    const breakPeriod: BreakPeriod = {
      id: Date.now().toString(),
      startTime: now,
      duration: 0,
      type,
    }

    activeSession.breaks.push(breakPeriod)
    this.timeEntries.push(timeEntry)

    return { success: true, session: activeSession }
  }

  static endBreak(employeeId: string, notes?: string): { success: boolean; session?: WorkSession; error?: string } {
    const activeSession = this.getCurrentSession(employeeId)
    if (!activeSession) {
      return { success: false, error: "You must be checked in to end a break." }
    }

    // Find active break
    const lastBreak = activeSession.breaks[activeSession.breaks.length - 1]
    if (!lastBreak || lastBreak.endTime) {
      return { success: false, error: "You are not currently on a break." }
    }

    const now = new Date().toISOString()

    // Create time entry
    const timeEntry: TimeEntry = {
      id: Date.now().toString(),
      employeeId,
      type: "break-end",
      timestamp: now,
      notes,
    }

    // Update break
    lastBreak.endTime = now
    lastBreak.duration = Math.floor((new Date(now).getTime() - new Date(lastBreak.startTime).getTime()) / (1000 * 60))

    this.timeEntries.push(timeEntry)

    return { success: true, session: activeSession }
  }

  static getEmployeeWorkSessions(employeeId: string, limit?: number): WorkSession[] {
    const sessions = this.workSessions
      .filter((session) => session.employeeId === employeeId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return limit ? sessions.slice(0, limit) : sessions
  }

  static getEmployeeTimeEntries(employeeId: string, limit?: number): TimeEntry[] {
    const entries = this.timeEntries
      .filter((entry) => entry.employeeId === employeeId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    return limit ? entries.slice(0, limit) : entries
  }

  static getWeeklySummary(employeeId: string, weekStart: string): TimesheetSummary {
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)

    const weekSessions = this.workSessions.filter((session) => {
      const sessionDate = new Date(session.date)
      return (
        session.employeeId === employeeId &&
        sessionDate >= new Date(weekStart) &&
        sessionDate <= weekEnd &&
        session.status === "completed"
      )
    })

    const totalHours = weekSessions.reduce((sum, session) => sum + session.totalHours, 0)
    const totalBreakMinutes = weekSessions.reduce((sum, session) => sum + session.totalBreakMinutes, 0)
    const netHours = weekSessions.reduce((sum, session) => sum + session.netHours, 0)
    const grossPay = weekSessions.reduce((sum, session) => sum + session.grossPay, 0)

    return {
      employeeId,
      weekStart,
      weekEnd: weekEnd.toISOString().split("T")[0],
      totalHours,
      totalBreakMinutes,
      netHours,
      grossPay,
      sessionsCount: weekSessions.length,
    }
  }

  private static calculateSessionTotals(session: WorkSession): void {
    if (!session.checkOut) return

    const checkInTime = new Date(session.checkIn)
    const checkOutTime = new Date(session.checkOut)

    // Calculate total hours
    const totalMilliseconds = checkOutTime.getTime() - checkInTime.getTime()
    session.totalHours = totalMilliseconds / (1000 * 60 * 60)

    // Calculate total break minutes
    session.totalBreakMinutes = session.breaks.reduce((sum, breakPeriod) => sum + breakPeriod.duration, 0)

    // Calculate net hours (total hours minus breaks)
    session.netHours = session.totalHours - session.totalBreakMinutes / 60

    // Calculate gross pay
    session.grossPay = session.netHours * session.hourlyRate
  }

  static formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  static formatHours(hours: number): string {
    const wholeHours = Math.floor(hours)
    const minutes = Math.round((hours - wholeHours) * 60)
    if (minutes === 0) {
      return `${wholeHours}h`
    }
    return `${wholeHours}h ${minutes}m`
  }

  static getCurrentBreakStatus(employeeId: string): { onBreak: boolean; breakType?: string; startTime?: string } {
    const activeSession = this.getCurrentSession(employeeId)
    if (!activeSession) return { onBreak: false }

    const lastBreak = activeSession.breaks[activeSession.breaks.length - 1]
    if (lastBreak && !lastBreak.endTime) {
      return {
        onBreak: true,
        breakType: lastBreak.type,
        startTime: lastBreak.startTime,
      }
    }

    return { onBreak: false }
  }
}
