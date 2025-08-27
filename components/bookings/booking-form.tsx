"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  BookingService,
  serviceTypes,
  type BookingFormData,
  type ServiceType,
} from "@/lib/bookings";
import { Loader2 } from "lucide-react";

interface BookingFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function BookingForm({ onSuccess, onCancel }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    serviceType: "basic",
    vehicleType: "",
    vehicleMake: "",
    vehicleModel: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = BookingService.createBooking(formData);

      if (result.success) {
        onSuccess?.();
      } else {
        setError(result.error || "Failed to create booking");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Customer Information */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Customer Information
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">Full Name *</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) =>
                  handleInputChange("customerName", e.target.value)
                }
                placeholder="Enter customer name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerEmail">Email Address *</Label>
              <Input
                id="customerEmail"
                type="email"
                value={formData.customerEmail}
                onChange={(e) =>
                  handleInputChange("customerEmail", e.target.value)
                }
                placeholder="customer@email.com"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerPhone">Phone Number *</Label>
            <Input
              id="customerPhone"
              type="tel"
              value={formData.customerPhone}
              onChange={(e) =>
                handleInputChange("customerPhone", e.target.value)
              }
              placeholder="+61 400 123 456"
              required
            />
          </div>
        </div>
      </div>

      {/* Service Information */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Service Information
        </h3>
        <div className="space-y-2">
          <Label htmlFor="serviceType">Service Type *</Label>
          <Select
            value={formData.serviceType}
            onValueChange={(value: ServiceType) =>
              handleInputChange("serviceType", value)
            }
          >
            <SelectTrigger className="cursor-pointer">
              <SelectValue placeholder="Select service type" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(serviceTypes).map(([key, service]) => (
                <SelectItem key={key} value={key} className="cursor-pointer">
                  {service.name} - ${service.price} ({service.duration} min)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Vehicle Information */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Vehicle Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="vehicleType">Vehicle Type *</Label>
            <Select
              value={formData.vehicleType}
              onValueChange={(value) => handleInputChange("vehicleType", value)}
            >
              <SelectTrigger className="cursor-pointer">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sedan" className="cursor-pointer">
                  Sedan
                </SelectItem>
                <SelectItem value="hatchback" className="cursor-pointer">
                  Hatchback
                </SelectItem>
                <SelectItem value="suv" className="cursor-pointer">
                  SUV
                </SelectItem>
                <SelectItem value="ute" className="cursor-pointer">
                  Ute
                </SelectItem>
                <SelectItem value="van" className="cursor-pointer">
                  Van
                </SelectItem>
                <SelectItem value="luxury" className="cursor-pointer">
                  Luxury
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="vehicleMake">Make *</Label>
            <Input
              id="vehicleMake"
              value={formData.vehicleMake}
              onChange={(e) => handleInputChange("vehicleMake", e.target.value)}
              placeholder="Toyota, Ford, etc."
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vehicleModel">Model *</Label>
            <Input
              id="vehicleModel"
              value={formData.vehicleModel}
              onChange={(e) =>
                handleInputChange("vehicleModel", e.target.value)
              }
              placeholder="Camry, Falcon, etc."
              required
            />
          </div>
        </div>
      </div>

      {/* Booking Details */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Booking Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="preferredDate">Preferred Date *</Label>
            <Input
              id="preferredDate"
              type="date"
              value={formData.preferredDate}
              onChange={(e) =>
                handleInputChange("preferredDate", e.target.value)
              }
              min={today}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredTime">Preferred Time *</Label>
            <Input
              id="preferredTime"
              type="time"
              value={formData.preferredTime}
              onChange={(e) =>
                handleInputChange("preferredTime", e.target.value)
              }
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="notes">Special Notes</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange("notes", e.target.value)}
            placeholder="Any special requests or notes..."
            rows={3}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="flex-1 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating Booking...
            </>
          ) : (
            "Create Booking"
          )}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
