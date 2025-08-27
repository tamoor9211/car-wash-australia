"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, ResponsiveContainer, LineChart, Line } from "recharts"
import type { ReportSummary } from "@/lib/reports"

interface RevenueChartProps {
  data: ReportSummary
}

export function RevenueChart({ data }: RevenueChartProps) {
  const chartData = data.dailyRevenue.map((item) => ({
    date: new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    revenue: item.revenue,
    bookings: item.bookings,
  }))

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "#059669",
    },
    bookings: {
      label: "Bookings",
      color: "#0891b2",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Revenue Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="date" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke={chartConfig.revenue.color}
                strokeWidth={2}
                dot={{ fill: chartConfig.revenue.color }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
