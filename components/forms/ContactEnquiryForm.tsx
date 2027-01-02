"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Info, Loader2 } from "lucide-react";
import { contactEnquirySchema } from "@/lib/validation";

const inputClasses =
  "mt-1.5 block w-full rounded-lg border border-slate-100 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600/70 transition-colors focus:border-navy-950 focus:outline-none focus:ring-2 focus:ring-gold-500/60";

export function ContactEnquiryForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    topic: "General Enquiry" as "Education Consultancy" | "Travel Agency" | "General Enquiry",
    message: "",
    consent: false,
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = contactEnquirySchema.safeParse(form);
    if (!parsed.success) {
      const rawErrors = parsed.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, list] of Object.entries(rawErrors)) {
        if (list?.[0]) mapped[key] = list[0];
      }
      setFieldErrors(mapped);
      setStatus("error");
      setServerMessage("Please review the highlighted fields before sending your message.");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.error || "Unable to send your message.");
        return;
      }
      setStatus("success");
      setReferenceId(data.referenceId || "");
      setServerMessage(data.message || "Your message has been received.");
    } catch {
      setStatus("error");
      setServerMessage("A network error occurred. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-gold-500">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-serif text-3xl font-bold text-navy-950">Message Received</h2>
        {referenceId ? (
          <p className="mt-3 text-sm font-semibold text-navy-800">
            Reference Number: <span className="font-mono text-navy-950">{referenceId}</span>
          </p>
        ) : null}
        <p className="mt-3 text-base leading-relaxed text-slate-600">{serverMessage}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm({
              fullName: "",
              email: "",
              topic: "General Enquiry",
              message: "",
              consent: false,
            });
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-950" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-navy-950">Preview Mode:</strong> Messages are
          validated on both client and server but are not dispatched by email in this phase.
        </p>
      </div>

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cnt-name" className="block text-sm font-medium text-navy-950">
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="cnt-name"
              type="text"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              className={inputClasses}
              placeholder="Your name"
            />
            {fieldErrors.fullName ? (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.fullName}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="cnt-email" className="block text-sm font-medium text-navy-950">
              Email Address <span className="text-red-700">*</span>
            </label>
            <input
              id="cnt-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className={inputClasses}
              placeholder="you@example.com"
            />
            {fieldErrors.email ? (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="cnt-topic" className="block text-sm font-medium text-navy-950">
            Enquiry Topic <span className="text-red-700">*</span>
          </label>
          <select
            id="cnt-topic"
            value={form.topic}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                topic: e.target.value as
                  | "Education Consultancy"
                  | "Travel Agency"
                  | "General Enquiry",
              }))
            }
            className={inputClasses}
          >
            <option value="General Enquiry">General Enquiry</option>
            <option value="Education Consultancy">Education Consultancy</option>
            <option value="Travel Agency">Travel Agency</option>
          </select>
        </div>

        <div>
          <label htmlFor="cnt-message" className="block text-sm font-medium text-navy-950">
            Message <span className="text-red-700">*</span>
          </label>
          <textarea
            id="cnt-message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className={inputClasses}
            placeholder="How can Imperial Route assist you?"
          />
          {fieldErrors.message ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.message}</p>
          ) : null}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-900">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm((p) => ({ ...p, consent: e.target.checked }))}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-950 focus:ring-gold-500"
            />
            <span>
              I consent to being contacted regarding this enquiry.{" "}
              <span className="text-red-700">*</span>
            </span>
          </label>
          {fieldErrors.consent ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.consent}</p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
