"use client";
import { Badge } from "@/components/ui/badge";
import { Modal, ModalSection, InfoRow, InfoGrid } from "@/components/ui/modal";
import { Separator } from "@/components/ui/separator";
import {
  type Booking,
  type BookingStatus,
  BookingService,
  serviceTypes,
} from "@/lib/bookings";
import {
  Calendar,
  Clock,
  User,
  Car,
  Phone,
  Mail,
  DollarSign,
  FileText,
  MapPin,
  Wrench,
} from "lucide-react";
import { BookingActions } from "./booking-actions";

interface BookingDetailsProps {
  booking: Booking;
  onClose: () => void;
  onStatusUpdate: (
    bookingId: string,
    newStatus: BookingStatus,
    assignedEmployee?: string
  ) => void;
}

export function BookingDetails({
  booking,
  onClose,
  onStatusUpdate,
}: BookingDetailsProps) {
  const serviceInfo = serviceTypes[booking.serviceType];

  return (
    <Modal open={true} onOpenChange={onClose} title="Booking Details" size="lg">
      <div className="space-y-5">
        {/* Status Badge at the top */}
        <div className="flex items-center justify-between">
          <Badge className={BookingService.getStatusColor(booking.status)}>
            {BookingService.getStatusLabel(booking.status)}
          </Badge>
          <BookingActions booking={booking} onStatusUpdate={onStatusUpdate} />
        </div>

        {/* Customer Information */}
        <ModalSection
          title="Customer Information"
          icon={<User className="h-4 w-4" />}
        >
          <InfoRow
            icon={<User className="h-4 w-4" />}
            label="Customer"
            value={booking.customerName}
          />
          <InfoRow
            icon={<Mail className="h-4 w-4" />}
            label="Email Address"
            value={booking.customerEmail}
          />
          <InfoRow
            icon={<Phone className="h-4 w-4" />}
            label="Phone Number"
            value={booking.customerPhone}
          />
        </ModalSection>

        {/* Service Information */}
        <ModalSection
          title="Service Information"
          icon={<Wrench className="h-4 w-4" />}
        >
          <InfoGrid cols={2}>
            <InfoRow
              icon={<Car className="h-4 w-4" />}
              label="Service Type"
              value={serviceInfo.name}
            />
            <InfoRow
              icon={<Clock className="h-4 w-4" />}
              label="Estimated Duration"
              value={`${booking.estimatedDuration} minutes`}
            />
            <InfoRow
              icon={<DollarSign className="h-4 w-4" />}
              label="Service Price"
              value={`$${booking.price}`}
            />
            {booking.assignedEmployee && (
              <InfoRow
                icon={<User className="h-4 w-4" />}
                label="Assigned Employee"
                value={booking.assignedEmployee}
              />
            )}
          </InfoGrid>
        </ModalSection>

        {/* Vehicle Information */}
        <ModalSection
          title="Vehicle Information"
          icon={<Car className="h-4 w-4" />}
        >
          <InfoGrid cols={3}>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {booking.vehicleMake}
              </p>
              <p className="text-xs text-gray-500">Make</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {booking.vehicleModel}
              </p>
              <p className="text-xs text-gray-500">Model</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 capitalize">
                {booking.vehicleType}
              </p>
              <p className="text-xs text-gray-500">Type</p>
            </div>
          </InfoGrid>
        </ModalSection>

        {/* Booking Schedule */}
        <ModalSection
          title="Booking Schedule"
          icon={<Calendar className="h-4 w-4" />}
        >
          <InfoGrid cols={2}>
            <InfoRow
              icon={<Calendar className="h-4 w-4" />}
              label="Preferred Date"
              value={new Date(booking.preferredDate).toLocaleDateString()}
            />
            <InfoRow
              icon={<Clock className="h-4 w-4" />}
              label="Preferred Time"
              value={booking.preferredTime}
            />
          </InfoGrid>

          {booking.notes && (
            <>
              <Separator className="my-3" />
              <div className="flex items-start gap-3">
                <FileText className="h-4 w-4 text-gray-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Special Notes
                  </p>
                  <p className="text-xs text-gray-600">{booking.notes}</p>
                </div>
              </div>
            </>
          )}
        </ModalSection>

        {/* Timeline */}
        <ModalSection title="Timeline" icon={<Clock className="h-4 w-4" />}>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Created:</span>
              <span className="text-gray-900">
                {new Date(booking.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Last Updated:</span>
              <span className="text-gray-900">
                {new Date(booking.updatedAt).toLocaleString()}
              </span>
            </div>
          </div>
        </ModalSection>
      </div>
    </Modal>
  );
}
