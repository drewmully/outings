"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    eventType: "",
    guestCount: "",
    eventDate: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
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
      <div className="text-center py-16 animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold/30 mb-6">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-gold"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-serif text-3xl md:text-4xl text-cream mb-4">
          We&apos;ll be in touch
        </h3>
        <p className="text-muted text-lg max-w-md mx-auto leading-relaxed">
          Our team is crafting personalized options for your event. Expect to
          hear from us within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
            Your Name *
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
          <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
            Email Address *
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Acme Corp"
            className="form-input"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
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
              Select event type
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
            Estimated Guest Count *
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
        <div>
          <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
            Event Date
          </label>
          <input
            type="date"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            className="form-input"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-[0.15em] text-muted mb-2">
          Tell us about your event
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Any special requests, themes, branding requirements, or details that would help us curate the perfect box..."
          className="form-input resize-none"
        />
      </div>

      <div className="pt-2">
        <button type="submit" className="btn-primary w-full md:w-auto">
          <span>Get Your Personalized Options</span>
        </button>
        <p className="text-muted text-xs mt-3">
          We&apos;ll respond within 24 hours with custom package options
          tailored to your event.
        </p>
      </div>
    </form>
  );
}
