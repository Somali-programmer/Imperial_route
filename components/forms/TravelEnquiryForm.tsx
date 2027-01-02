"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Info, Loader2 } from "lucide-react";
import { TRAVEL_SERVICE_TYPES, travelEnquirySchema } from "@/lib/validation";

type TravelFormState = {
  fullName: string;
  email: string;
  phone: string;
  serviceType: (typeof TRAVEL_SERVICE_TYPES)[number];
  departureLocation: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  travellers: string;
  message: string;
  consent: boolean;
};

const inputClasses =
  "mt-1.5 block w-full rounded-lg border border-slate-100 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600/70 transition-colors focus:border-navy-950 focus:outline-none focus:ring-2 focus:ring-gold-500/60";

export function TravelEnquiryForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<TravelFormState>({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "Flight booking",
    departureLocation: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    travellers: "1",
    message: "",
    consent: false,
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    const requested = searchParams.get("service");
    if (requested && (TRAVEL_SERVICE_TYPES as readonly string[]).includes(requested)) {
      setForm((prev) => ({
        ...prev,
        serviceType: requested as (typeof TRAVEL_SERVICE_TYPES)[number],
      }));
    }
  }, [searchParams]);

  const showDepartureField =
    form.serviceType === "Flight booking" ||
    form.serviceType === "Tour package" ||
    form.serviceType === "Other";

  const updateField = <K extends keyof TravelFormState>(
    key: K,
    value: TravelFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = travelEnquirySchema.safeParse({
      ...form,
      travellers: Number(form.travellers),
    });

    if (!parsed.success) {
      const rawErrors = parsed.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, list] of Object.entries(rawErrors)) {
        if (list?.[0]) mapped[key] = list[0];
      }
      setFieldErrors(mapped);
      setStatus("error");
      setServerMessage("Please review the highlighted fields before sending your enquiry.");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/travel-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.error || "Unable to send your travel enquiry.");
        return;
      }
      setStatus("success");
      setReferenceId(data.referenceId || "");
      setServerMessage(data.message || "Your travel enquiry has been received.");
    } catch {
      setStatus("error");
      setServerMessage("A network error occurred. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-gold-500">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-bold text-navy-950">
          Travel Enquiry Received
        </h3>
        {referenceId ? (
          <p className="mt-3 text-sm font-semibold text-navy-800">
            Reference Number: <span className="font-mono text-navy-950">{referenceId}</span>
          </p>
        ) : null}
        <p className="mt-3 text-base leading-relaxed text-slate-600">{serverMessage}</p>
        <div className="mt-6 rounded-xl border border-gold-500/40 bg-slate-50 p-4 text-sm text-navy-950">
          <p className="font-semibold">Enquiry Only — Not a Confirmed Booking</p>
          <p className="mt-1 text-slate-600">
            This submission does not issue a ticket, confirm a hotel reservation, or approve a visa.
            No data is stored in a production database during Phase 1 preview mode.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setReferenceId("");
            setServerMessage("");
            setForm((prev) => ({
              ...prev,
              destination: "",
              departureDate: "",
              returnDate: "",
              message: "",
              consent: false,
            }));
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
    >
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-950" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-navy-950">Enquiry Form (Not Live Booking):</strong>{" "}
          Do not include passport numbers or scans in this general form. Validation runs client- and
          server-side in Phase 1 preview mode.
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="trv-fullName" className="block text-sm font-medium text-navy-950">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="trv-fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={inputClasses}
            placeholder="Your full name"
          />
          {fieldErrors.fullName ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="trv-email" className="block text-sm font-medium text-navy-950">
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="trv-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputClasses}
            placeholder="you@example.com"
          />
          {fieldErrors.email ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="trv-phone" className="block text-sm font-medium text-navy-950">
            Phone / WhatsApp <span className="text-red-700">*</span>
          </label>
          <input
            id="trv-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className={inputClasses}
            placeholder="+251 ..."
          />
          {fieldErrors.phone ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.phone}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="trv-serviceType" className="block text-sm font-medium text-navy-950">
            Service Type <span className="text-red-700">*</span>
          </label>
          <select
            id="trv-serviceType"
            value={form.serviceType}
            onChange={(e) =>
              updateField(
                "serviceType",
                e.target.value as (typeof TRAVEL_SERVICE_TYPES)[number]
              )
            }
            className={inputClasses}
          >
            {TRAVEL_SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {showDepartureField ? (
          <div>
            <label htmlFor="trv-departure" className="block text-sm font-medium text-navy-950">
              Departure City / Country
            </label>
            <input
              id="trv-departure"
              type="text"
              value={form.departureLocation}
              onChange={(e) => updateField("departureLocation", e.target.value)}
              className={inputClasses}
              placeholder="Where you will depart from"
            />
          </div>
        ) : null}

        <div>
          <label htmlFor="trv-destination" className="block text-sm font-medium text-navy-950">
            Destination <span className="text-red-700">*</span>
          </label>
          <input
            id="trv-destination"
            type="text"
            value={form.destination}
            onChange={(e) => updateField("destination", e.target.value)}
            aria-invalid={Boolean(fieldErrors.destination)}
            className={inputClasses}
            placeholder="City or country"
          />
          {fieldErrors.destination ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.destination}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="trv-depDate" className="block text-sm font-medium text-navy-950">
            Preferred Departure Date <span className="text-red-700">*</span>
          </label>
          <input
            id="trv-depDate"
            type="date"
            value={form.departureDate}
            onChange={(e) => updateField("departureDate", e.target.value)}
            aria-invalid={Boolean(fieldErrors.departureDate)}
            className={inputClasses}
          />
          {fieldErrors.departureDate ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.departureDate}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="trv-retDate" className="block text-sm font-medium text-navy-950">
            Return Date (Optional)
          </label>
          <input
            id="trv-retDate"
            type="date"
            value={form.returnDate}
            onChange={(e) => updateField("returnDate", e.target.value)}
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="trv-travellers" className="block text-sm font-medium text-navy-950">
            Number of Travellers <span className="text-red-700">*</span>
          </label>
          <input
            id="trv-travellers"
            type="number"
            min={1}
            max={50}
            value={form.travellers}
            onChange={(e) => updateField("travellers", e.target.value)}
            aria-invalid={Boolean(fieldErrors.travellers)}
            className={inputClasses}
          />
          {fieldErrors.travellers ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.travellers}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="trv-message" className="block text-sm font-medium text-navy-950">
            Additional Requirements (Optional)
          </label>
          <textarea
            id="trv-message"
            rows={4}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            className={inputClasses}
            placeholder="Share cabin preferences, budget range, hotel standards, or visa questions."
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-900">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-950 focus:ring-gold-500"
            />
            <span>
              I understand this is a travel enquiry (not a confirmed booking) and consent to being
              contacted regarding my request. <span className="text-red-700">*</span>
            </span>
          </label>
          {fieldErrors.consent ? (
            <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.consent}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600 disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Send a Travel Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
