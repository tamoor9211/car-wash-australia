"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Clock, DollarSign, Users, Bell, Shield, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const { toast } = useToast()
  const [settings, setSettings] = useState({
    // Business Settings
    businessName: "Car Wash Australia",
    businessEmail: "admin@carwash.com.au",
    businessPhone: "+61 2 1234 5678",
    businessAddress: "123 Main Street, Sydney NSW 2000",

    // Operating Hours
    openTime: "07:00",
    closeTime: "18:00",
    operatingDays: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"],

    // Service Settings
    defaultServiceDuration: 60,
    maxBookingsPerDay: 50,
    advanceBookingDays: 30,

    // Pricing Settings
    basicWashPrice: 25,
    premiumWashPrice: 45,
    deluxeWashPrice: 65,

    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    bookingReminders: true,
    promotionalEmails: true,

    // System Settings
    autoApproveBookings: false,
    requireCustomerPhone: true,
    allowOnlinePayments: true,
    taxRate: 10,
  })

  const handleSave = () => {
    console.log("[v0] Saving settings:", settings)
    toast({
      title: "Settings saved",
      description: "Your settings have been updated successfully.",
    })
  }

  const handleInputChange = (field: string, value: any) => {
    setSettings((prev) => ({ ...prev, [field]: value }))
  }

  const toggleDay = (day: string) => {
    setSettings((prev) => ({
      ...prev,
      operatingDays: prev.operatingDays.includes(day)
        ? prev.operatingDays.filter((d) => d !== day)
        : [...prev.operatingDays, day],
    }))
  }

  const days = [
    { key: "monday", label: "Monday" },
    { key: "tuesday", label: "Tuesday" },
    { key: "wednesday", label: "Wednesday" },
    { key: "thursday", label: "Thursday" },
    { key: "friday", label: "Friday" },
    { key: "saturday", label: "Saturday" },
    { key: "sunday", label: "Sunday" },
  ]

  return (
    <DashboardLayout allowedRoles={["admin"]}>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-serif font-bold">Settings</h1>
            <p className="text-muted-foreground mt-2">Manage your business configuration and system preferences</p>
          </div>

          <Tabs defaultValue="business" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="business" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Business
              </TabsTrigger>
              <TabsTrigger value="operations" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Operations
              </TabsTrigger>
              <TabsTrigger value="pricing" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Pricing
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="system" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                System
              </TabsTrigger>
            </TabsList>

            <TabsContent value="business" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Business Information</CardTitle>
                  <CardDescription>Update your business details and contact information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business Name</Label>
                      <Input
                        id="businessName"
                        value={settings.businessName}
                        onChange={(e) => handleInputChange("businessName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessEmail">Business Email</Label>
                      <Input
                        id="businessEmail"
                        type="email"
                        value={settings.businessEmail}
                        onChange={(e) => handleInputChange("businessEmail", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessPhone">Phone Number</Label>
                      <Input
                        id="businessPhone"
                        value={settings.businessPhone}
                        onChange={(e) => handleInputChange("businessPhone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessAddress">Address</Label>
                      <Textarea
                        id="businessAddress"
                        value={settings.businessAddress}
                        onChange={(e) => handleInputChange("businessAddress", e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="operations" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Operating Hours</CardTitle>
                  <CardDescription>Set your business hours and operating days</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="openTime">Opening Time</Label>
                      <Input
                        id="openTime"
                        type="time"
                        value={settings.openTime}
                        onChange={(e) => handleInputChange("openTime", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="closeTime">Closing Time</Label>
                      <Input
                        id="closeTime"
                        type="time"
                        value={settings.closeTime}
                        onChange={(e) => handleInputChange("closeTime", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Operating Days</Label>
                    <div className="flex flex-wrap gap-2">
                      {days.map((day) => (
                        <Badge
                          key={day.key}
                          variant={settings.operatingDays.includes(day.key) ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => toggleDay(day.key)}
                        >
                          {day.label}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Booking Settings</CardTitle>
                  <CardDescription>Configure booking limits and scheduling options</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="defaultServiceDuration">Default Service Duration (minutes)</Label>
                      <Input
                        id="defaultServiceDuration"
                        type="number"
                        value={settings.defaultServiceDuration}
                        onChange={(e) => handleInputChange("defaultServiceDuration", Number.parseInt(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxBookingsPerDay">Max Bookings Per Day</Label>
                      <Input
                        id="maxBookingsPerDay"
                        type="number"
                        value={settings.maxBookingsPerDay}
                        onChange={(e) => handleInputChange("maxBookingsPerDay", Number.parseInt(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="advanceBookingDays">Advance Booking Days</Label>
                      <Input
                        id="advanceBookingDays"
                        type="number"
                        value={settings.advanceBookingDays}
                        onChange={(e) => handleInputChange("advanceBookingDays", Number.parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pricing" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Service Pricing</CardTitle>
                  <CardDescription>Set default prices for your services</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="basicWashPrice">Basic Wash ($)</Label>
                      <Input
                        id="basicWashPrice"
                        type="number"
                        step="0.01"
                        value={settings.basicWashPrice}
                        onChange={(e) => handleInputChange("basicWashPrice", Number.parseFloat(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="premiumWashPrice">Premium Wash ($)</Label>
                      <Input
                        id="premiumWashPrice"
                        type="number"
                        step="0.01"
                        value={settings.premiumWashPrice}
                        onChange={(e) => handleInputChange("premiumWashPrice", Number.parseFloat(e.target.value))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="deluxeWashPrice">Deluxe Wash ($)</Label>
                      <Input
                        id="deluxeWashPrice"
                        type="number"
                        step="0.01"
                        value={settings.deluxeWashPrice}
                        onChange={(e) => handleInputChange("deluxeWashPrice", Number.parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.1"
                      value={settings.taxRate}
                      onChange={(e) => handleInputChange("taxRate", Number.parseFloat(e.target.value))}
                      className="w-32"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Configure how you want to receive notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-600">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => handleInputChange("emailNotifications", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-gray-600">Receive notifications via SMS</p>
                    </div>
                    <Switch
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => handleInputChange("smsNotifications", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Booking Reminders</Label>
                      <p className="text-sm text-gray-600">Send reminders to customers before appointments</p>
                    </div>
                    <Switch
                      checked={settings.bookingReminders}
                      onCheckedChange={(checked) => handleInputChange("bookingReminders", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Promotional Emails</Label>
                      <p className="text-sm text-gray-600">Allow sending promotional emails to customers</p>
                    </div>
                    <Switch
                      checked={settings.promotionalEmails}
                      onCheckedChange={(checked) => handleInputChange("promotionalEmails", checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="system" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Configuration</CardTitle>
                  <CardDescription>Configure system behavior and security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Auto-approve Bookings</Label>
                      <p className="text-sm text-gray-600">Automatically approve new booking requests</p>
                    </div>
                    <Switch
                      checked={settings.autoApproveBookings}
                      onCheckedChange={(checked) => handleInputChange("autoApproveBookings", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Require Customer Phone</Label>
                      <p className="text-sm text-gray-600">Make phone number mandatory for bookings</p>
                    </div>
                    <Switch
                      checked={settings.requireCustomerPhone}
                      onCheckedChange={(checked) => handleInputChange("requireCustomerPhone", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Allow Online Payments</Label>
                      <p className="text-sm text-gray-600">Enable online payment processing</p>
                    </div>
                    <Switch
                      checked={settings.allowOnlinePayments}
                      onCheckedChange={(checked) => handleInputChange("allowOnlinePayments", checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end">
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
