"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { ReportSummary } from "@/lib/reports"

interface EmployeePerformanceProps {
  data: ReportSummary
}

export function EmployeePerformance({ data }: EmployeePerformanceProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Employee Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.topEmployees.map((employee, index) => (
            <div key={employee.employee} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-emerald-100 text-emerald-700">
                      {employee.employee
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {index === 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 bg-yellow-500 text-white text-xs">
                      1
                    </Badge>
                  )}
                </div>
                <div>
                  <p className="font-medium">{employee.employee}</p>
                  <p className="text-sm text-muted-foreground">{employee.bookings} bookings completed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-emerald-600">${employee.revenue.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">
                  ${(employee.revenue / employee.bookings).toFixed(2)} avg
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
