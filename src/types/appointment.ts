export type AppointmentStatus = "pending" | "confirmed" | "cancelled";
export type PaymentStatus = "unpaid" | "paid";

export type Appointment = {
  _id: string;
  serviceId: string;
  serviceName: string;
  serviceImage: string;
  category: string;
  duration: number;
  appointmentDate: string;
  timeSlot: string;
  message: string;
  servicePrice: number;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type AdminAppointment = Appointment & {
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  customerImage?: string | null;
};
