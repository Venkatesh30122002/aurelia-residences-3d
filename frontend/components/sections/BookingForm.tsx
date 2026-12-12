
"use client";

import { useEffect, useState } from "react";

type BookingFormProps = {
  selectedApartment: string | null;
};

type FormData = {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
};

export default function BookingForm({
  selectedApartment,
}: BookingFormProps) {
  const [today, setToday] = useState("");

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Calculate today's date after the component mounts.
  // This avoids the Next.js prerendering error.
  useEffect(() => {
    const currentDate = new Date();

    const localDate = [
      currentDate.getFullYear(),
      String(currentDate.getMonth() + 1).padStart(2, "0"),
      String(currentDate.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(localDate);
  }, []);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setStatus("");
    setIsSuccess(false);

    const bookingData = {
      ...formData,
      message: selectedApartment
        ? `Apartment: ${selectedApartment}. ${formData.message}`
        : formData.message,
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("Backend API URL is not configured.");
      }

      const response = await fetch(
        `${apiUrl}/api/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Booking submission failed."
        );
      }

      setIsSuccess(true);

      setStatus(
        result.message ||
          "Viewing request submitted successfully! Our team will contact you soon."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        preferredDate: "",
        message: "",
      });
    } catch (error) {
      setIsSuccess(false);

      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to submit your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
    >
      <p className="eyebrow">BOOK YOUR VISIT</p>

      <h2>Let's Find Your New Home</h2>

      <p>
        Schedule a personal visit to experience
        AURELIA RESIDENCES.
      </p>

      {selectedApartment && (
        <p>
          Selected apartment:{" "}
          <strong>{selectedApartment}</strong>
        </p>
      )}

      <input
        name="name"
        type="text"
        placeholder="Your Full Name"
        value={formData.name}
        onChange={handleChange}
        autoComplete="name"
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Your Email Address"
        value={formData.email}
        onChange={handleChange}
        autoComplete="email"
        required
      />

      <input
        name="phone"
        type="tel"
        placeholder="Your Phone Number"
        value={formData.phone}
        onChange={handleChange}
        autoComplete="tel"
        required
      />

      <label htmlFor="preferredDate">
        Preferred Visit Date
      </label>

      <input
        id="preferredDate"
        name="preferredDate"
        type="date"
        value={formData.preferredDate}
        onChange={handleChange}
        min={today || undefined}
        required
      />

      <textarea
        name="message"
        placeholder="Your Message"
        value={formData.message}
        onChange={handleChange}
        rows={4}
      />

      <button
        type="submit"
        disabled={loading || !today}
      >
        {loading
          ? "Submitting..."
          : "Submit Booking Request"}
      </button>

      {status && (
        <p
          role="status"
          aria-live="polite"
          style={{
            color: isSuccess ? "#4ade80" : "#f87171",
            marginTop: "15px",
          }}
        >
          {status}
        </p>
      )}
    </form>
  );
}
