export type Customer = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  image?: string | null;
  isBlocked: boolean;
  createdAt: string;
  appointmentCount: number;
  totalPaid: number;
};
