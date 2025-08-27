"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { ReportFilters } from "@/components/reports/report-filters"
import { ReportSummaryCards } from "@/components/reports/report-summary"
import { RevenueChart } from "@/components/reports/revenue-chart"
import { TopServicesChart } from "@/components/reports/top-services-chart"
import { EmployeePerformance } from "@/components/reports/employee-performance"
import {
  mockSalesData,
  generateReport,
  getDateRange,
  exportToCSV,
  exportToPDF,
  type ReportPeriod,
  type ReportSummary,
} from "@/lib/reports"

export default function ReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>("7days")
  const [customStartDate, setCustomStartDate] = useState("")
  const [customEndDate, setCustomEndDate] = useState("")
  const [reportData, setReportData] = useState<ReportSummary | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const generateReportData = () => {
    setIsLoading(true)

    try {
      const { startDate, endDate } = getDateRange(
        period,
        customStartDate ? new Date(customStartDate) : undefined,
        customEndDate ? new Date(customEndDate) : undefined,
      )

      const report = generateReport(mockSalesData, startDate, endDate)
      setReportData(report)
    } catch (error) {
      console.error("Error generating report:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleExportCSV = () => {
    if (!reportData) return

    const { startDate, endDate } = getDateRange(
      period,
      customStartDate ? new Date(customStartDate) : undefined,
      customEndDate ? new Date(customEndDate) : undefined,
    )

    const filteredData = mockSalesData.filter(
      (sale) => sale.date >= startDate && sale.date <= endDate && sale.status === "completed",
    )

    const filename = `sales-report-${period}-${new Date().toISOString().split("T")[0]}.csv`
    exportToCSV(filteredData, filename)
  }

  const handleExportPDF = () => {
    if (!reportData) return

    const periodLabel =
      period === "custom"
        ? `${customStartDate} to ${customEndDate}`
        : period === "7days"
          ? "Last 7 Days"
          : period === "15days"
            ? "Last 15 Days"
            : "Last 30 Days"

    const filename = `sales-report-${period}-${new Date().toISOString().split("T")[0]}.pdf`
    exportToPDF(reportData, periodLabel, filename)
  }

  // Generate initial report
  useEffect(() => {
    generateReportData()
  }, [period, customStartDate, customEndDate])

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 max-w-full overflow-x-hidden">
        <div className="space-y-6 max-w-full">
          <div>
            <h1 className="text-3xl font-serif font-bold">Sales Reports</h1>
            <p className="text-muted-foreground">Generate and analyze sales performance reports</p>
          </div>

          <ReportFilters
            period={period}
            customStartDate={customStartDate}
            customEndDate={customEndDate}
            onPeriodChange={setPeriod}
            onCustomStartDateChange={setCustomStartDate}
            onCustomEndDateChange={setCustomEndDate}
            onGenerateReport={generateReportData}
            onExportCSV={handleExportCSV}
            onExportPDF={handleExportPDF}
            isLoading={isLoading}
          />

          {reportData && (
            <div className="space-y-6 max-w-full overflow-x-hidden">
              <ReportSummaryCards data={reportData} />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 max-w-full">
                <div className="min-w-0">
                  <RevenueChart data={reportData} />
                </div>
                <div className="min-w-0">
                  <TopServicesChart data={reportData} />
                </div>
              </div>

              <div className="max-w-full overflow-x-hidden">
                <EmployeePerformance data={reportData} />
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
