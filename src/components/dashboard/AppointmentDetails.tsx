import Image from "next/image";
import { formatDate, formatDateTime, formatPrice } from "@/lib/format";
import StatusBadge from "./StatusBadge";
import type { Appointment } from "@/types/appointment";

export default function AppointmentDetails({ appointment }: { appointment: Appointment }) {
  const rows = [
    { label: "Category", value: appointment.category },
    { label: "Date", value: formatDate(appointment.appointmentDate) },
    { label: "Time", value: appointment.timeSlot },
    { label: "Duration", value: appointment.duration ? `${appointment.duration} min` : "-" },
    { label: "Price", value: formatPrice(appointment.servicePrice) },
    { label: "Requested on", value: formatDateTime(appointment.createdAt) },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Image
          src={appointment.serviceImage}
          alt={appointment.serviceName}
          width={72}
          height={72}
          className="h-18 w-18 rounded-lg object-cover"
        />
        <div>
          <p className="font-heading text-lg font-bold text-heading">{appointment.serviceName}</p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            <StatusBadge status={appointment.status} />
            <StatusBadge status={appointment.paymentStatus} />
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg bg-page p-4 text-sm">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-muted">{row.label}</dt>
            <dd className="font-semibold text-heading">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <p className="text-sm text-muted">Your message</p>
        <p className="mt-1 text-body">{appointment.message || "No message added."}</p>
      </div>
    </div>
  );
}
