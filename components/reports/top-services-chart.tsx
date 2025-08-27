"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { ReportSummary } from "@/lib/reports"

interface TopServicesChartProps {
  data: ReportSummary
}

export function TopServicesChart({ data }: TopServicesChartProps) {
  const chartData = data.topServices.map((item) => ({
    service: item.service.length > 15 ? item.service.substring(0, 15) + "..." : item.service,
    fullService: item.service,
    revenue: item.revenue,
    count: item.count,
  }))

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "#059669",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Services by Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="horizontal">
              <XAxis type="number" />
              <YAxis dataKey="service" type="category" width={120} />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name, props) => [
                  `$${value}`,
                  "Revenue",
                  `${props.payload.fullService} (${props.payload.count} bookings)`,
                ]}
              />
              <Bar dataKey="revenue" fill={chartConfig.revenue.color} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
