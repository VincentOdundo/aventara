"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { TRIPADVISOR_REVIEW_URL } from "../../data/company";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = formData.get("subject");

    const waText = `🌍 *Cima Brava Adventures Contact Form*\n\n👤 Name: ${name}\n📧 Email: ${email}\n📋 Subject: ${subject}\n\n💬 Message:\n${message}\n\n- Sent to cimabravaadventures@gmail.com`;
    const waUrl = `https://wa.me/254112346049?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t-2 border-midnight-black pt-8"
    >
      <h2 className="text-2xl font-headline font-bold text-safari-brown mb-8">
        Send Us a Safari Inquiry
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div>
          <label htmlFor="cf-name" className="block hz-eyebrow text-safari-brown/65 mb-1">
            Full Name <span className="text-crane-red">*</span>
          </label>
          <input
            type="text"
            id="cf-name"
            name="name"
            autoComplete="name"
            required
            className="w-full bg-transparent border-0 border-b border-midnight-black/25 rounded-none px-0 py-3 text-lg text-midnight-black focus:outline-none focus:border-sunset-orange focus-visible:ring-0 transition-colors placeholder:text-safari-brown/40"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="block hz-eyebrow text-safari-brown/65 mb-1">
            Email <span className="text-crane-red">*</span>
          </label>
          <input
            type="email"
            id="cf-email"
            name="email"
            autoComplete="email"
            required
            className="w-full bg-transparent border-0 border-b border-midnight-black/25 rounded-none px-0 py-3 text-lg text-midnight-black focus:outline-none focus:border-sunset-orange focus-visible:ring-0 transition-colors placeholder:text-safari-brown/40"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div className="mb-8">
        <label htmlFor="cf-subject" className="block hz-eyebrow text-safari-brown/65 mb-1">
          Subject
        </label>
        <select
          id="cf-subject"
          name="subject"
          className="w-full bg-transparent border-0 border-b border-midnight-black/25 rounded-none px-0 py-3 text-lg text-midnight-black focus:outline-none focus:border-sunset-orange focus-visible:ring-0 transition-colors"
        >
          <option>Safari Booking</option>
          <option>Custom Itinerary (Tsavo / Ol Pejeta / Private)</option>
          <option>Kenya &amp; Tanzania Cross-Border Quote</option>
          <option>Nairobi Half-Day Layover Tour</option>
          <option>Group or Family Booking</option>
        </select>
      </div>

      <div className="mb-8">
        <label htmlFor="cf-message" className="block hz-eyebrow text-safari-brown/65 mb-1">
          Message <span className="text-crane-red">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows="5"
          className="w-full bg-transparent border-0 border-b border-midnight-black/25 rounded-none px-0 py-3 text-lg text-midnight-black focus:outline-none focus:border-sunset-orange focus-visible:ring-0 transition-colors resize-none placeholder:text-safari-brown/40"
          placeholder="Share your travel dates, number of travellers, shared or private 4x4 preference, and parks you want to visit..."
        ></textarea>
      </div>

      <button
        type="submit"
        className="btn-destinations px-9 py-4 text-base w-full md:w-auto"
      >
        <Send size={18} />
        <span>Send via WhatsApp</span>
      </button>
      <p className="text-xs text-safari-brown/75 mt-3">
        Prefer email? Write directly to{" "}
        <a
          href="mailto:cimabravaadventures@gmail.com"
          className="text-sunset-orange font-semibold underline"
        >
          cimabravaadventures@gmail.com
        </a>
        .
      </p>
      {submitted && (
        <div className="mt-6 border-l-2 border-sunset-orange pl-4 py-1 text-sm text-safari-brown leading-relaxed">
          <p className="font-bold text-midnight-black mb-1">
            WhatsApp inquiry ready — thank you!
          </p>
          <p>
            If WhatsApp did not open in a new tab, email your dates directly to{" "}
            <a
              href="mailto:cimabravaadventures@gmail.com"
              className="text-sunset-orange font-semibold underline"
            >
              cimabravaadventures@gmail.com
            </a>{" "}
            for a confirmed USD quote within 24 hours. Already travelled with us?{" "}
            <a
              href={TRIPADVISOR_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sunset-orange font-semibold underline"
            >
              Review us on TripAdvisor
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
