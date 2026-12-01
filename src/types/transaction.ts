export type Transaction = {
  _id: string;
  amount: number;
  currency: string;
  stripeSessionId: string;
  status: "paid" | "failed";
  createdAt: string;
  serviceName: string;
  appointmentDate?: string;
  timeSlot?: string;
  customerName?: string;
  customerEmail?: string;
};
