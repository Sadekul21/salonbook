"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck } from "lucide-react";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/api";
import { TIME_SLOTS } from "@/lib/timeSlots";
import type { Service } from "@/types/service";

type Props = {
  service: Service;
  customerName: string;
};

// today's date as yyyy-mm-dd in the user's own time zone
const getToday = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().split("T")[0];
};

export default function BookingForm({ service, customerName }: Props) {
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  const handleDateChange = async (value: string) => {
    setDate(value);
    setTimeSlot("");
    setErrorMessage("");
    setBookedSlots([]);
    if (!value) return;

    const res = await authFetch(`/appointments/booked-slots?serviceId=${service._id}&date=${value}`);
    if (res.ok) {
      setBookedSlots(await res.json());
    }
  };

  const handleBooking = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const message = String(formData.get("message") || "");

    if (!date || !timeSlot) {
      setErrorMessage("Please choose a date and a time slot.");
      return;
    }

    setErrorMessage("");
    setLoading(true);
    const res = await authFetch("/appointments", {
      method: "POST",
      body: JSON.stringify({ serviceId: service._id, appointmentDate: date, timeSlot, message }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setErrorMessage(data.message || "Could not send your request");
      return;
    }

    toast.success("Appointment request sent!");
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface p-7 text-center">
        <CircleCheck size={44} className="text-success" />
        <h2 className="font-heading text-2xl font-extrabold text-heading">Request sent</h2>
        <p className="text-body">
          {service.serviceName} on {date} at {timeSlot}. Your request is <strong>pending</strong> until the
          salon confirms it. You can pay once it&apos;s confirmed.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/customer/appointments"
            className="rounded-md bg-royal px-5 py-3 font-semibold text-inverse hover:bg-royal-hover"
          >
            View my appointments
          </Link>
          <Link
            href="/services"
            className="rounded-md border border-line-strong px-5 py-3 font-semibold text-heading hover:border-heading"
          >
            Browse more
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleBooking}
      className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 shadow-sm md:p-7"
    >
      <div>
        <h2 className="font-heading text-2xl font-extrabold text-heading">Request an appointment</h2>
        <p className="mt-1 text-sm text-muted">
          {service.serviceName} · {service.duration} min ·{" "}
          <strong className="text-heading">${service.price.toFixed(2)}</strong> · Booking as {customerName}
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="date" className="text-sm font-semibold text-heading">
          Appointment date
        </label>
        <input
          id="date"
          type="date"
          min={getToday()}
          value={date}
          onChange={(e) => handleDateChange(e.target.value)}
          required
          className="h-12 rounded-md border border-input px-3.5 text-[15px] outline-none focus:border-heading"
        />
        <span className="text-sm text-muted">Choose today or a later date.</span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-heading">Available time slot</span>
        <div className="grid grid-cols-3 gap-2">
          {TIME_SLOTS.map((slot) => {
            const taken = bookedSlots.includes(slot);
            return (
              <button
                key={slot}
                type="button"
                disabled={!date || taken}
                aria-pressed={timeSlot === slot}
                onClick={() => setTimeSlot(slot)}
                className={`h-11 rounded-md border text-sm font-semibold ${
                  timeSlot === slot
                    ? "border-ink bg-ink text-inverse"
                    : taken
                      ? "border-dashed border-line bg-page text-disabled line-through"
                      : "border-input bg-surface text-heading hover:border-heading disabled:opacity-50"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        {!date && <span className="text-sm text-muted">Pick a date first to see open slots.</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-semibold text-heading">
          Additional message <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          maxLength={500}
          placeholder="Anything your barber should know?"
          className="rounded-md border border-input px-3.5 py-3 text-[15px] outline-none focus:border-heading"
        />
      </div>

      {errorMessage && (
        <p role="alert" className="flex gap-2 rounded-md bg-error-soft px-3 py-2.5 text-sm font-medium text-error">
          <CircleAlert size={17} className="mt-0.5 shrink-0" />
          {errorMessage}
        </p>
      )}

      <div className="flex justify-between border-y border-line-subtle py-3.5">
        <span className="text-body">
          {service.serviceName}
          {timeSlot && ` · ${timeSlot}`}
        </span>
        <strong className="text-heading">${service.price.toFixed(2)}</strong>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="h-12 rounded-md bg-royal font-semibold text-inverse hover:bg-royal-hover disabled:opacity-60"
      >
        {loading ? "Sending request…" : "Send appointment request"}
      </button>
      <p className="-mt-2 text-center text-xs text-muted">
        No payment now. You&apos;ll pay from your dashboard after the salon confirms.
      </p>
    </form>
  );
}
