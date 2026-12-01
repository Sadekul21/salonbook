"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { authFetch } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";

type PaymentInfo = {
  paymentStatus: "paid" | "unpaid";
  amount: number;
  currency: string;
  serviceName: string;
  appointmentDate?: string;
  timeSlot?: string;
};

export default function PaymentConfirmation({ sessionId }: { sessionId: string }) {
  const [info, setInfo] = useState<PaymentInfo | null>(null);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  useEffect(() => {
    authFetch(`/payments/session/${sessionId}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setInfo(data);

        // webhook may take a few seconds, keep checking
        if (data.paymentStatus !== "paid" && tries < 10) {
          setTimeout(() => setTries(tries + 1), 2000);
        }
      })
      .catch((err) => setError(err.message || "We couldn't check this payment."));
  }, [sessionId, tries]);

  if (error) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-5 py-16">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-heading">Something went wrong</h1>
          <p className="text-body">{error}</p>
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

  const confirmed = info?.paymentStatus === "paid";

  return (
    <section className="flex min-h-[60vh] items-center justify-center px-5 py-16">
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-line bg-surface p-8 text-center">
        {confirmed ? (
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/15">
            <CircleCheck size={34} className="text-success" />
          </span>
        ) : (
          <LoaderCircle size={44} className="animate-spin text-royal" />
        )}

        <h1 className="font-heading text-3xl font-extrabold text-heading">
          {confirmed ? "Payment successful" : "Confirming your payment…"}
        </h1>
        <p className="text-body">
          {confirmed
            ? "Thanks! Your appointment is paid and booked in. See you at the salon."
            : "Stripe has received your payment. We're waiting for the final confirmation, this usually takes a few seconds."}
        </p>

        {info && (
          <dl className="grid w-full grid-cols-2 gap-3 rounded-lg bg-page p-4 text-left text-sm">
            <div className="col-span-2">
              <dt className="text-muted">Service</dt>
              <dd className="font-semibold text-heading">{info.serviceName}</dd>
            </div>
            {info.appointmentDate && (
              <div>
                <dt className="text-muted">Date & time</dt>
                <dd className="font-semibold text-heading">
                  {formatDate(info.appointmentDate)}, {info.timeSlot}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-muted">Amount</dt>
              <dd className="font-semibold text-heading">
                {formatPrice(info.amount)} {info.currency.toUpperCase()}
              </dd>
            </div>
          </dl>
        )}

        {!confirmed && tries >= 10 && (
          <p className="text-sm text-muted">
            This is taking longer than usual. Your payment status will update in your dashboard shortly.
          </p>
        )}

        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/customer/appointments"
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            My appointments
          </Link>
          <Link
            href="/dashboard/customer/payments"
            className="rounded-md border border-line-strong px-5 py-3 font-semibold text-heading hover:border-heading"
          >
            Payment history
          </Link>
        </div>
      </div>
    </section>
  );
}
