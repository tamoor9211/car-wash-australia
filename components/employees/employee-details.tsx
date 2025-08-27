"use client";

import { Badge } from "@/components/ui/badge";
import { Modal, ModalSection, InfoRow, InfoGrid } from "@/components/ui/modal";
import { Separator } from "@/components/ui/separator";
import { type Employee, EmployeeService, employeeRoles } from "@/lib/employees";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  DollarSign,
  MapPin,
  AlertCircle,
  UserCheck,
  Briefcase,
} from "lucide-react";
import { EmployeeActions } from "./employee-actions";

interface EmployeeDetailsProps {
  employee: Employee;
  onClose: () => void;
  onStatusUpdate?: (
    employeeId: string,
    newStatus: "active" | "on_leave" | "terminated"
  ) => void;
  onEdit?: (employee: Employee) => void;
  onDelete?: (employeeId: string) => void;
}

export function EmployeeDetails({
  employee,
  onClose,
  onStatusUpdate,
  onEdit,
  onDelete,
}: EmployeeDetailsProps) {
  const roleInfo = employeeRoles[employee.role];

  return (
    <Modal
      open={true}
      onOpenChange={onClose}
      title="Employee Details"
      size="lg"
    >
      <div className="space-y-5">
        {/* Status Badge and Actions */}
        <div className="flex items-center justify-between">
          <Badge className={EmployeeService.getStatusColor(employee.status)}>
            {EmployeeService.getStatusLabel(employee.status)}
          </Badge>
          <EmployeeActions
            employee={employee}
            onStatusUpdate={onStatusUpdate}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>

        {/* Personal Information */}
        <ModalSection
          title="Personal Information"
          icon={<User className="h-4 w-4" />}
        >
          <InfoRow
            icon={<User className="h-4 w-4" />}
            label="Full Name"
            value={`${employee.firstName} ${employee.lastName}`}
          />
          <InfoRow
            icon={<Mail className="h-4 w-4" />}
            label="Email Address"
            value={employee.email}
          />
          <InfoRow
            icon={<Phone className="h-4 w-4" />}
            label="Phone Number"
            value={employee.phone}
          />
          {employee.address && (
            <InfoRow
              icon={<MapPin className="h-4 w-4" />}
              label="Address"
              value={employee.address}
            />
          )}
        </ModalSection>

        {/* Employment Information */}
        <ModalSection
          title="Employment Information"
          icon={<Briefcase className="h-4 w-4" />}
        >
          <InfoGrid cols={2}>
            <InfoRow
              icon={<UserCheck className="h-4 w-4" />}
              label="Employee ID"
              value={employee.id}
            />
            <InfoRow
              icon={<Briefcase className="h-4 w-4" />}
              label="Role"
              value={roleInfo.name}
            />
            <InfoRow
              icon={<DollarSign className="h-4 w-4" />}
              label="Hourly Rate"
              value={`$${employee.hourlyRate.toFixed(2)}`}
            />
            <InfoRow
              icon={<Calendar className="h-4 w-4" />}
              label="Hire Date"
              value={new Date(employee.hireDate).toLocaleDateString()}
            />
          </InfoGrid>

          {roleInfo.description && (
            <>
              <Separator className="my-3" />
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900 mb-1">
                  Role Description
                </p>
                <p>{roleInfo.description}</p>
              </div>
            </>
          )}
        </ModalSection>

        {/* Emergency Contact */}
        {employee.emergencyContact && (
          <ModalSection
            title="Emergency Contact"
            icon={<AlertCircle className="h-4 w-4" />}
          >
            <InfoGrid cols={3}>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {employee.emergencyContact.name}
                </p>
                <p className="text-xs text-gray-500">Contact Name</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {employee.emergencyContact.phone}
                </p>
                <p className="text-xs text-gray-500">Contact Phone</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {employee.emergencyContact.relationship}
                </p>
                <p className="text-xs text-gray-500">Relationship</p>
              </div>
            </InfoGrid>
          </ModalSection>
        )}

        {/* Performance Summary */}
        <ModalSection
          title="Performance Summary"
          icon={<UserCheck className="h-4 w-4" />}
        >
          <InfoGrid cols={3}>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {employee.performance?.totalJobs || 0}
              </p>
              <p className="text-xs text-gray-500">Total Jobs</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {employee.performance?.averageRating?.toFixed(1) || "N/A"}
              </p>
              <p className="text-xs text-gray-500">Average Rating</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {employee.performance?.onTimePercentage || 0}%
              </p>
              <p className="text-xs text-gray-500">On-Time Rate</p>
            </div>
          </InfoGrid>
        </ModalSection>

        {/* Additional Notes */}
        {employee.notes && (
          <ModalSection
            title="Additional Notes"
            icon={<AlertCircle className="h-4 w-4" />}
          >
            <p className="text-sm text-gray-600">{employee.notes}</p>
          </ModalSection>
        )}

        {/* Timeline */}
        <ModalSection title="Timeline" icon={<Clock className="h-4 w-4" />}>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Created:</span>
              <span className="text-gray-900">
                {new Date(employee.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Last Updated:</span>
              <span className="text-gray-900">
                {new Date(employee.updatedAt).toLocaleString()}
              </span>
            </div>
            {employee.lastActive && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Last Active:</span>
                <span className="text-gray-900">
                  {new Date(employee.lastActive).toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </ModalSection>
      </div>
    </Modal>
  );
}
