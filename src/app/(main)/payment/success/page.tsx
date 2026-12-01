import Link from "next/link";
import PaymentConfirmation from "@/components/payment/PaymentConfirmation";

type Props = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function PaymentSuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams;

  if (!session_id) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-5 py-16">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-heading">No payment found</h1>
          <p className="text-body">This page opens after a Stripe payment. Your appointments are in your dashboard.</p>
          <Link
            href="/dashboard/customer/appointments"
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            Go to my appointments
          </Link>
        </div>
      </section>
    );
  }

  return <PaymentConfirmation sessionId={session_id} />;
}
