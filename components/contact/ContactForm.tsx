"use client";

import { useRef, useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";

type Fields = {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
  consent: boolean;
};

const emptyFields: Fields = {
  name: "",
  email: "",
  company: "",
  interest: "",
  message: "",
  consent: false,
};

const interests = [
  "AI & Data",
  "Applications",
  "Cloud",
  "Cybersecurity",
  "Digital Workplace",
  "Network & Infrastructure",
  "Managed Services",
  "Technology Procurement",
  "Something else",
];

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  const update = <Key extends keyof Fields>(key: Key, value: Fields[Key]) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};

    if (!fields.name.trim()) next.name = "Enter your name.";
    if (!fields.email.trim()) next.email = "Enter your work email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email address.";
    if (!fields.company.trim()) next.company = "Enter your organization.";
    if (!fields.interest) next.interest = "Choose an area of interest.";
    if (fields.message.trim().length < 20) next.message = "Add a little more detail (at least 20 characters).";
    if (!fields.consent) next.consent = "Confirm that we may contact you about this inquiry.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setSent(true);
    window.setTimeout(() => statusRef.current?.focus(), 0);
  };

  if (sent) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-teal-200 bg-teal-50/60 p-6 outline-none sm:p-8"
      >
        <CircleCheck aria-hidden="true" className="h-7 w-7 text-teal-700" strokeWidth={1.6} />
        <h2 className="h2 mt-4 text-[1.7rem]">Thanks — that came through.</h2>
        <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-ink-soft">
          A solution consultant will review the note and reply directly. If the request is about a specific environment
          or initiative, including those details helps us bring the right people to the first conversation.
        </p>
        <div className="mt-5 rounded border border-line bg-paper px-4 py-3">
          <p className="text-[0.72rem] leading-relaxed text-ink-mute">
            Demonstration form: this static build does not transmit or store the information entered. Submitting only
            shows this confirmation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFields(emptyFields);
            setSent(false);
          }}
          className="btn btn-secondary mt-5"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-lg border border-line bg-paper p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            Name <span aria-hidden="true" className="text-copper">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className="field"
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 text-[0.75rem] text-[#a83333]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="label">
            Work email <span aria-hidden="true" className="text-copper">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className="field"
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 text-[0.75rem] text-[#a83333]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="label">
            Organization <span aria-hidden="true" className="text-copper">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "error-company" : undefined}
            className="field"
          />
          {errors.company && (
            <p id="error-company" className="mt-1.5 text-[0.75rem] text-[#a83333]">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-interest" className="label">
            Area of interest <span aria-hidden="true" className="text-copper">*</span>
          </label>
          <select
            id="contact-interest"
            name="interest"
            value={fields.interest}
            onChange={(event) => update("interest", event.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? "error-interest" : undefined}
            className="field"
          >
            <option value="">Select an area</option>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p id="error-interest" className="mt-1.5 text-[0.75rem] text-[#a83333]">
              {errors.interest}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="label">
          What can we help with? <span aria-hidden="true" className="text-copper">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          className="field resize-y"
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 text-[0.75rem] text-[#a83333]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-[0.8rem] leading-relaxed text-ink-soft">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={fields.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "error-consent" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-teal-800"
          />
          <span>I confirm that Inline Systems may contact me about this inquiry.</span>
        </label>
        {errors.consent && (
          <p id="error-consent" className="mt-1.5 text-[0.75rem] text-[#a83333]">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.7rem] leading-relaxed text-ink-mute">
          Static demonstration form. Nothing is transmitted or stored.
        </p>
        <button type="submit" className="btn btn-primary">
          Send inquiry
          <Send aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
