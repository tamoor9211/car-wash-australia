"use client";

import { Modal } from "@/components/ui/modal";
import { EmployeeForm } from "./employee-form";
import type { Employee } from "@/lib/employees";

interface EmployeeFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee?: Employee;
  onSuccess?: () => void;
}

export function EmployeeFormModal({
  open,
  onOpenChange,
  employee,
  onSuccess,
}: EmployeeFormModalProps) {
  const handleSuccess = () => {
    onSuccess?.();
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={employee ? "Edit Employee" : "Add New Employee"}
      description={
        employee
          ? "Update employee information and details"
          : "Fill in the details to add a new employee"
      }
      size="lg"
    >
      <EmployeeForm
        employee={employee}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </Modal>
  );
}

