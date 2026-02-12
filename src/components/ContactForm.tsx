"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventType: "",
    guestCount: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <div className="text-center py-12 animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-gold/30 mb-5">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-gold"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl md:text-3xl text-cream mb-3">
          We&apos;ll be in touch
        </h3>
        <p className="text-muted text-base max-w-sm mx-auto leading-relaxed">
          Expect personalized options for your event within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
            Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Smith"
            className="form-input"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@company.com"
            className="form-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
            Event Type *
          </label>
          <select
            name="eventType"
            required
            value={formData.eventType}
            onChange={handleChange}
            className="form-input appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%237a8c7a' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
            }}
          >
            <option value="" disabled>
              Select type
            </option>
            <option value="corporate">Corporate Outing</option>
            <option value="charity">Charity Tournament</option>
            <option value="wedding">Wedding Golf Event</option>
            <option value="bachelor">Bachelor / Bachelorette</option>
            <option value="club">Club Championship</option>
            <option value="member-guest">Member-Guest</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
            Guest Count *
          </label>
          <input
            type="number"
            name="guestCount"
            required
            min="1"
            value={formData.guestCount}
            onChange={handleChange}
            placeholder="72"
            className="form-input"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-[0.12em] text-muted mb-2">
          Anything else?{" "}
          <span className="normal-case tracking-normal text-muted/60">
            (optional)
          </span>
        </label>
        <textarea
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Branding details, special requests, timeline..."
          className="form-input resize-none"
        />
      </div>

      <div className="pt-1">
        <button type="submit" className="btn-filled w-full sm:w-auto">
          Get My Custom Options
        </button>
        <p className="text-muted/60 text-[12px] mt-3">
          No commitment. We&apos;ll respond within 24 hours.
        </p>
      </div>
    </form>
  );
}
