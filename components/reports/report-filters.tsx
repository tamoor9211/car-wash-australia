"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Download, FileText } from "lucide-react"
import type { ReportPeriod } from "@/lib/reports"

interface ReportFiltersProps {
  period: ReportPeriod
  customStartDate: string
  customEndDate: string
  onPeriodChange: (period: ReportPeriod) => void
  onCustomStartDateChange: (date: string) => void
  onCustomEndDateChange: (date: string) => void
  onGenerateReport: () => void
  onExportCSV: () => void
  onExportPDF: () => void
  isLoading?: boolean
}

export function ReportFilters({
  period,
  customStartDate,
  customEndDate,
  onPeriodChange,
  onCustomStartDateChange,
  onCustomEndDateChange,
  onGenerateReport,
  onExportCSV,
  onExportPDF,
  isLoading = false,
}: ReportFiltersProps) {
  return (
    <Card className="bg-white shadow-sm border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 cursor-pointer">
          <CalendarIcon className="h-5 w-5" />
          Report Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="period" className="cursor-pointer">
              Time Period
            </Label>
            <Select value={period} onValueChange={(value: ReportPeriod) => onPeriodChange(value)}>
              <SelectTrigger className="cursor-pointer">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="15days">Last 15 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {period === "custom" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="startDate" className="cursor-pointer">
                  Start Date
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={customStartDate}
                  onChange={(e) => onCustomStartDateChange(e.target.value)}
                  className="cursor-pointer"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate" className="cursor-pointer">
                  End Date
                </Label>
                <Input
                  id="endDate"
                  type="date"
                  value={customEndDate}
                  onChange={(e) => onCustomEndDateChange(e.target.value)}
                  className="cursor-pointer"
                />
              </div>
            </>
          )}

          <div className="flex items-end">
            <Button onClick={onGenerateReport} disabled={isLoading} className="w-full cursor-pointer">
              {isLoading ? "Generating..." : "Generate Report"}
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t">
          <Button variant="outline" size="sm" onClick={onExportCSV} className="cursor-pointer bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={onExportPDF} className="cursor-pointer bg-transparent">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
