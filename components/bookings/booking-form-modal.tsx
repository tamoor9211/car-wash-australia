"use client";

import { Modal } from "@/components/ui/modal";
import { BookingForm } from "./booking-form";

interface BookingFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function BookingFormModal({
  open,
  onOpenChange,
  onSuccess,
}: BookingFormModalProps) {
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
      title="New Booking Request"
      description="Fill in the details to create a new car wash booking"
      size="lg"
    >
      <BookingForm onSuccess={handleSuccess} onCancel={handleCancel} />
    </Modal>
  );
}

