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
  EmployeeService,
  employeeRoles,
  type EmployeeFormData,
  type EmployeeRole,
  type Employee,
} from "@/lib/employees";
import { Loader2 } from "lucide-react";

interface EmployeeFormProps {
  employee?: Employee; // For editing existing employee
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function EmployeeForm({
  employee,
  onSuccess,
  onCancel,
}: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    firstName: employee?.firstName || "",
    lastName: employee?.lastName || "",
    email: employee?.email || "",
    phone: employee?.phone || "",
    address: employee?.address || "",
    role: employee?.role || "washer",
    hourlyRate: employee?.hourlyRate || 25,
    hireDate: employee?.hireDate ? employee.hireDate.split("T")[0] : "",
    emergencyContactName: employee?.emergencyContact?.name || "",
    emergencyContactPhone: employee?.emergencyContact?.phone || "",
    emergencyContactRelationship:
      employee?.emergencyContact?.relationship || "",
    notes: employee?.notes || "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      let result;

      if (employee) {
        // Update existing employee
        result = EmployeeService.updateEmployee(employee.id, formData);
      } else {
        // Create new employee
        result = EmployeeService.createEmployee(formData);
      }

      if (result.success) {
        onSuccess?.();
      } else {
        setError(result.error || "Failed to save employee");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (
    field: keyof EmployeeFormData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Get maximum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Personal Information */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              placeholder="Enter first name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              placeholder="Enter last name"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="employee@carwash.com.au"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="+61 400 123 456"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
            placeholder="Enter home address"
          />
        </div>
      </div>

      {/* Employment Information */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Employment Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="role">Role *</Label>
            <Select
              value={formData.role}
              onValueChange={(value: EmployeeRole) =>
                handleInputChange("role", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(employeeRoles).map(([key, role]) => (
                  <SelectItem key={key} value={key}>
                    {role.name} - {role.description}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hourlyRate">Hourly Rate ($) *</Label>
            <Input
              id="hourlyRate"
              type="number"
              step="0.50"
              min="0"
              value={formData.hourlyRate}
              onChange={(e) =>
                handleInputChange("hourlyRate", Number(e.target.value))
              }
              placeholder="25.00"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="hireDate">Hire Date *</Label>
          <Input
            id="hireDate"
            type="date"
            value={formData.hireDate}
            onChange={(e) => handleInputChange("hireDate", e.target.value)}
            max={today}
            required
          />
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Emergency Contact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="emergencyContactName">Contact Name</Label>
            <Input
              id="emergencyContactName"
              value={formData.emergencyContactName}
              onChange={(e) =>
                handleInputChange("emergencyContactName", e.target.value)
              }
              placeholder="Enter contact name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="emergencyContactPhone">Contact Phone</Label>
            <Input
              id="emergencyContactPhone"
              type="tel"
              value={formData.emergencyContactPhone}
              onChange={(e) =>
                handleInputChange("emergencyContactPhone", e.target.value)
              }
              placeholder="+61 400 123 456"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="emergencyContactRelationship">Relationship</Label>
          <Input
            id="emergencyContactRelationship"
            value={formData.emergencyContactRelationship}
            onChange={(e) =>
              handleInputChange("emergencyContactRelationship", e.target.value)
            }
            placeholder="e.g., Spouse, Parent, Sibling"
          />
        </div>
      </div>

      {/* Notes */}
      <div className="bg-gray-50/50 rounded-lg p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">
          Additional Notes
        </h3>
        <div className="space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange("notes", e.target.value)}
            placeholder="Any additional notes about the employee..."
            rows={3}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-2">
        <Button type="submit" disabled={isLoading} className="flex-1">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {employee ? "Updating Employee..." : "Adding Employee..."}
            </>
          ) : (
            <>{employee ? "Update Employee" : "Add Employee"}</>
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
