"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CustomerService, type ActivityLevel, type PromotionalEmail } from "@/lib/customers"
import { Loader2, Send, Users } from "lucide-react"

interface PromotionalEmailFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export function PromotionalEmailForm({ onSuccess, onCancel }: PromotionalEmailFormProps) {
  const [formData, setFormData] = useState({
    subject: "",
    content: "",
    activityLevels: [] as ActivityLevel[],
    minSpent: "",
    maxSpent: "",
    lastBookingDays: "",
  })

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [previewCount, setPreviewCount] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setIsLoading(true)

    try {
      if (!formData.subject.trim()) {
        setError("Email subject is required")
        return
      }

      if (!formData.content.trim()) {
        setError("Email content is required")
      }

      if (formData.activityLevels.length === 0) {
        setError("Please select at least one activity level")
        return
      }

      const email: PromotionalEmail = {
        id: Date.now().toString(),
        subject: formData.subject,
        content: formData.content,
        targetAudience: {
          activityLevels: formData.activityLevels,
          minSpent: formData.minSpent ? Number(formData.minSpent) : undefined,
          maxSpent: formData.maxSpent ? Number(formData.maxSpent) : undefined,
          lastBookingDays: formData.lastBookingDays ? Number(formData.lastBookingDays) : undefined,
        },
        sentDate: new Date().toISOString(),
        recipientCount: 0,
      }

      const result = CustomerService.sendPromotionalEmail(email)

      if (result.success) {
        setSuccess(`Email sent successfully to ${result.recipientCount} customers!`)
        setTimeout(() => {
          onSuccess?.()
        }, 2000)
      } else {
        setError(result.error || "Failed to send email")
      }
    } catch (err) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleActivityLevelChange = (level: ActivityLevel, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      activityLevels: checked ? [...prev.activityLevels, level] : prev.activityLevels.filter((l) => l !== level),
    }))
  }

  const updatePreviewCount = () => {
    // Calculate how many customers would receive this email
    const customers = CustomerService.getAllCustomers()
    let count = 0

    customers.forEach((customer) => {
      if (!customer.marketingOptIn) return
      if (formData.activityLevels.length > 0 && !formData.activityLevels.includes(customer.activityLevel)) return
      if (formData.minSpent && customer.totalSpent < Number(formData.minSpent)) return
      if (formData.maxSpent && customer.totalSpent > Number(formData.maxSpent)) return
      if (formData.lastBookingDays && customer.lastBookingDate) {
        const daysSince = Math.floor(
          (Date.now() - new Date(customer.lastBookingDate).getTime()) / (1000 * 60 * 60 * 24),
        )
        if (daysSince > Number(formData.lastBookingDays)) return
      }
      count++
    })

    setPreviewCount(count)
  }

  // Update preview count when criteria changes
  React.useEffect(() => {
    updatePreviewCount()
  }, [formData.activityLevels, formData.minSpent, formData.maxSpent, formData.lastBookingDays])

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-2xl font-serif">Send Promotional Email</CardTitle>
        <CardDescription>Create and send targeted promotional emails to your customers</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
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

          {/* Email Content */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Email Content</h3>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject Line *</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="Enter email subject"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Email Content *</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                placeholder="Enter your promotional message..."
                rows={6}
                required
              />
            </div>
          </div>

          {/* Target Audience */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Target Audience</h3>

            <div className="space-y-3">
              <Label>Activity Levels *</Label>
              <div className="grid grid-cols-2 gap-3">
                {(["high", "medium", "low", "inactive"] as ActivityLevel[]).map((level) => (
                  <div key={level} className="flex items-center space-x-2">
                    <Checkbox
                      id={level}
                      checked={formData.activityLevels.includes(level)}
                      onCheckedChange={(checked) => handleActivityLevelChange(level, checked as boolean)}
                    />
                    <Label htmlFor={level} className="capitalize">
                      {CustomerService.getActivityLevelLabel(level)}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="minSpent">Minimum Spent ($)</Label>
                <Input
                  id="minSpent"
                  type="number"
                  value={formData.minSpent}
                  onChange={(e) => setFormData((prev) => ({ ...prev, minSpent: e.target.value }))}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxSpent">Maximum Spent ($)</Label>
                <Input
                  id="maxSpent"
                  type="number"
                  value={formData.maxSpent}
                  onChange={(e) => setFormData((prev) => ({ ...prev, maxSpent: e.target.value }))}
                  placeholder="No limit"
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastBookingDays">Last Booking Within (days)</Label>
              <Input
                id="lastBookingDays"
                type="number"
                value={formData.lastBookingDays}
                onChange={(e) => setFormData((prev) => ({ ...prev, lastBookingDays: e.target.value }))}
                placeholder="Any time"
                min="1"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4" />
              <span>
                This email will be sent to <strong>{previewCount}</strong> customers who have opted in for marketing
                emails.
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button type="submit" disabled={isLoading || previewCount === 0} className="flex-1">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending Email...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send to {previewCount} Customers
                </>
              )}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
