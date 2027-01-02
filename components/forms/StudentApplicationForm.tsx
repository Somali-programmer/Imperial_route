"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Info, Loader2 } from "lucide-react";
import { STUDY_LEVELS, studentApplicationSchema } from "@/lib/validation";

const STEPS = [
  { id: 1, title: "Personal Information" },
  { id: 2, title: "Academic Background" },
  { id: 3, title: "Study Preferences" },
  { id: 4, title: "Supporting Info" },
  { id: 5, title: "Review & Consent" },
] as const;

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  countryOfResidence: string;
  latestQualification: string;
  institutionName: string;
  graduationYear: string;
  academicResult: string;
  studyLevel: string;
  fieldOfStudy: string;
  preferredInstitution: string;
  intendedIntake: string;
  message: string;
  consent: boolean;
};

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  countryOfResidence: "",
  latestQualification: "",
  institutionName: "",
  graduationYear: "",
  academicResult: "",
  studyLevel: "",
  fieldOfStudy: "",
  preferredInstitution: "",
  intendedIntake: "",
  message: "",
  consent: false,
};

const STEP_FIELDS: Record<number, (keyof FormState)[]> = {
  1: ["fullName", "email", "phone", "countryOfResidence"],
  2: ["latestQualification", "institutionName", "graduationYear", "academicResult"],
  3: ["studyLevel", "fieldOfStudy", "preferredInstitution", "intendedIntake"],
  4: ["message"],
  5: ["consent"],
};

const inputClasses =
  "mt-1.5 block w-full rounded-lg border border-slate-100 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-600/70 transition-colors focus:border-navy-950 focus:outline-none focus:ring-2 focus:ring-gold-500/60";

export function StudentApplicationForm() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    const requestedUniversity = searchParams.get("university")?.trim().slice(0, 120);
    if (!requestedUniversity) return;
    setForm((prev) =>
      prev.preferredInstitution ? prev : { ...prev, preferredInstitution: requestedUniversity }
    );
  }, [searchParams]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep = (step: number): boolean => {
    const parsed = studentApplicationSchema.safeParse({
      ...form,
      consent: step === 5 ? form.consent : true,
    });
    if (parsed.success) {
      setFieldErrors({});
      return true;
    }
    const rawErrors = parsed.error.flatten().fieldErrors;
    const stepKeys = STEP_FIELDS[step] || [];
    const nextErrors: Record<string, string> = {};
    for (const key of stepKeys) {
      const msg = rawErrors[key as keyof typeof rawErrors]?.[0];
      if (msg) nextErrors[key] = msg;
    }
    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateStep(5)) return;

    const fullCheck = studentApplicationSchema.safeParse(form);
    if (!fullCheck.success) {
      const rawErrors = fullCheck.error.flatten().fieldErrors;
      const mapped: Record<string, string> = {};
      for (const [key, list] of Object.entries(rawErrors)) {
        if (list?.[0]) mapped[key] = list[0];
      }
      setFieldErrors(mapped);
      setStatus("error");
      setServerMessage("Please review all required fields across the application steps.");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/student-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullCheck.data),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.error || "Unable to submit your application request.");
        return;
      }
      setStatus("success");
      setReferenceId(data.referenceId || "");
      setServerMessage(data.message || "Your application request has been received.");
    } catch {
      setStatus("error");
      setServerMessage("A network error occurred while submitting your application. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-gold-500">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-serif text-3xl font-bold text-navy-950">
          Application Request Received
        </h2>
        {referenceId ? (
          <p className="mt-3 text-sm font-semibold text-navy-800">
            Reference Number: <span className="font-mono text-navy-950">{referenceId}</span>
          </p>
        ) : null}
        <p className="mt-3 text-base leading-relaxed text-slate-600">{serverMessage}</p>
        <div className="mt-6 rounded-xl border border-gold-500/40 bg-slate-50 p-4 text-sm text-navy-950">
          <p className="font-semibold">Important Notice</p>
          <p className="mt-1 text-slate-600">
            This form runs in Phase 1 preview mode (no student records are persisted to a
            production database). Submitting an application request does not guarantee admission,
            scholarship award, or visa approval.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setCurrentStep(1);
            setStatus("idle");
            setReferenceId("");
            setServerMessage("");
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Submit Another Request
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
      {/* Development preview banner */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-950" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-navy-950">Preview Mode:</strong> This multi-step
          application validates your information client- and server-side, but does not connect to a
          production database or store uploaded documents yet. Do not enter sensitive identification
          numbers.
        </p>
      </div>

      {/* Stepper */}
      <nav aria-label="Application steps" className="mb-8">
        <ol className="grid grid-cols-5 gap-2">
          {STEPS.map((step) => {
            const isComplete = step.id < currentStep;
            const isCurrent = step.id === currentStep;
            return (
              <li key={step.id} className="flex flex-col items-center text-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    isCurrent
                      ? "bg-gold-500 text-navy-950 ring-2 ring-navy-950/20"
                      : isComplete
                        ? "bg-navy-950 text-gold-300"
                        : "border border-slate-100 bg-slate-50 text-slate-600"
                  }`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {step.id}
                </div>
                <span
                  className={`mt-2 hidden text-[11px] font-medium leading-tight sm:block ${
                    isCurrent ? "text-navy-950" : "text-slate-600"
                  }`}
                >
                  {step.title}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-sm font-semibold text-navy-950 sm:hidden">
          Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1].title}
        </p>
      </nav>

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      {/* Step 1 */}
      {currentStep === 1 ? (
        <div className="space-y-5">
          <h2 className="font-serif text-2xl font-bold text-navy-950">Personal Information</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="app-fullName" className="block text-sm font-medium text-navy-950">
                Full Name <span className="text-red-700">*</span>
              </label>
              <input
                id="app-fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                aria-invalid={Boolean(fieldErrors.fullName)}
                className={inputClasses}
                placeholder="Enter your full legal name"
              />
              {fieldErrors.fullName ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.fullName}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="app-email" className="block text-sm font-medium text-navy-950">
                Email Address <span className="text-red-700">*</span>
              </label>
              <input
                id="app-email"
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
              <label htmlFor="app-phone" className="block text-sm font-medium text-navy-950">
                Phone / WhatsApp <span className="text-red-700">*</span>
              </label>
              <input
                id="app-phone"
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
              <label htmlFor="app-country" className="block text-sm font-medium text-navy-950">
                Country of Residence <span className="text-red-700">*</span>
              </label>
              <input
                id="app-country"
                type="text"
                autoComplete="country-name"
                value={form.countryOfResidence}
                onChange={(e) => updateField("countryOfResidence", e.target.value)}
                aria-invalid={Boolean(fieldErrors.countryOfResidence)}
                className={inputClasses}
                placeholder="e.g. Somalia, Ethiopia, Kenya"
              />
              {fieldErrors.countryOfResidence ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {fieldErrors.countryOfResidence}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* Step 2 */}
      {currentStep === 2 ? (
        <div className="space-y-5">
          <h2 className="font-serif text-2xl font-bold text-navy-950">Academic Background</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="app-qualification" className="block text-sm font-medium text-navy-950">
                Latest Qualification <span className="text-red-700">*</span>
              </label>
              <input
                id="app-qualification"
                type="text"
                value={form.latestQualification}
                onChange={(e) => updateField("latestQualification", e.target.value)}
                aria-invalid={Boolean(fieldErrors.latestQualification)}
                className={inputClasses}
                placeholder="e.g. High School Diploma, BSc"
              />
              {fieldErrors.latestQualification ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {fieldErrors.latestQualification}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="app-institution" className="block text-sm font-medium text-navy-950">
                School / University Name <span className="text-red-700">*</span>
              </label>
              <input
                id="app-institution"
                type="text"
                value={form.institutionName}
                onChange={(e) => updateField("institutionName", e.target.value)}
                aria-invalid={Boolean(fieldErrors.institutionName)}
                className={inputClasses}
                placeholder="Name of your most recent institution"
              />
              {fieldErrors.institutionName ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {fieldErrors.institutionName}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="app-gradYear" className="block text-sm font-medium text-navy-950">
                Graduation Year <span className="text-red-700">*</span>
              </label>
              <input
                id="app-gradYear"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={form.graduationYear}
                onChange={(e) => updateField("graduationYear", e.target.value)}
                aria-invalid={Boolean(fieldErrors.graduationYear)}
                className={inputClasses}
                placeholder="e.g. 2025"
              />
              {fieldErrors.graduationYear ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {fieldErrors.graduationYear}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="app-result" className="block text-sm font-medium text-navy-950">
                Grade / GPA / Result (Optional)
              </label>
              <input
                id="app-result"
                type="text"
                value={form.academicResult}
                onChange={(e) => updateField("academicResult", e.target.value)}
                className={inputClasses}
                placeholder="e.g. 3.6 GPA or 88%"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Step 3 */}
      {currentStep === 3 ? (
        <div className="space-y-5">
          <h2 className="font-serif text-2xl font-bold text-navy-950">Study Preferences</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="app-level" className="block text-sm font-medium text-navy-950">
                Intended Study Level <span className="text-red-700">*</span>
              </label>
              <select
                id="app-level"
                value={form.studyLevel}
                onChange={(e) => updateField("studyLevel", e.target.value)}
                aria-invalid={Boolean(fieldErrors.studyLevel)}
                className={inputClasses}
              >
                <option value="">Select study level</option>
                {STUDY_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              {fieldErrors.studyLevel ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.studyLevel}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="app-field" className="block text-sm font-medium text-navy-950">
                Intended Field / Programme <span className="text-red-700">*</span>
              </label>
              <input
                id="app-field"
                type="text"
                value={form.fieldOfStudy}
                onChange={(e) => updateField("fieldOfStudy", e.target.value)}
                aria-invalid={Boolean(fieldErrors.fieldOfStudy)}
                className={inputClasses}
                placeholder="e.g. Medicine, Civil Engineering, Computer Science"
              />
              {fieldErrors.fieldOfStudy ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {fieldErrors.fieldOfStudy}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="app-preferredUni" className="block text-sm font-medium text-navy-950">
                Preferred Institution (Optional)
              </label>
              <input
                id="app-preferredUni"
                type="text"
                value={form.preferredInstitution}
                onChange={(e) => updateField("preferredInstitution", e.target.value)}
                className={inputClasses}
                placeholder="Leave blank if open to guidance"
              />
            </div>

            <div>
              <label htmlFor="app-intake" className="block text-sm font-medium text-navy-950">
                Intended Intake <span className="text-red-700">*</span>
              </label>
              <input
                id="app-intake"
                type="text"
                value={form.intendedIntake}
                onChange={(e) => updateField("intendedIntake", e.target.value)}
                aria-invalid={Boolean(fieldErrors.intendedIntake)}
                className={inputClasses}
                placeholder="e.g. September 2027"
              />
              {fieldErrors.intendedIntake ? (
                <p className="mt-1.5 text-xs font-medium text-red-700">
                  {fieldErrors.intendedIntake}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* Step 4 */}
      {currentStep === 4 ? (
        <div className="space-y-5">
          <h2 className="font-serif text-2xl font-bold text-navy-950">Supporting Information</h2>
          <div>
            <label htmlFor="app-message" className="block text-sm font-medium text-navy-950">
              Additional Notes or Questions (Optional)
            </label>
            <textarea
              id="app-message"
              rows={5}
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
              className={inputClasses}
              placeholder="Share any questions regarding admission requirements, scholarship information, or timelines."
            />
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-navy-950">Document Uploads</p>
            <p className="mt-1">
              Private student document upload is disabled in this preview phase to protect applicant
              privacy. Official transcripts and certificates should only be shared once secure
              private storage is activated.
            </p>
          </div>
        </div>
      ) : null}

      {/* Step 5 */}
      {currentStep === 5 ? (
        <div className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-navy-950">Review &amp; Consent</h2>

          <div className="grid gap-4 rounded-xl border border-slate-100 bg-slate-50 p-5 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Full Name
              </p>
              <p className="mt-1 font-medium text-navy-950">{form.fullName || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Email / Phone
              </p>
              <p className="mt-1 font-medium text-navy-950">
                {form.email || "—"} &middot; {form.phone || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Country of Residence
              </p>
              <p className="mt-1 font-medium text-navy-950">{form.countryOfResidence || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Academic Background
              </p>
              <p className="mt-1 font-medium text-navy-950">
                {form.latestQualification || "—"} ({form.graduationYear || "—"}) —{" "}
                {form.institutionName || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Study Level &amp; Field
              </p>
              <p className="mt-1 font-medium text-navy-950">
                {form.studyLevel || "—"} — {form.fieldOfStudy || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Intended Intake
              </p>
              <p className="mt-1 font-medium text-navy-950">{form.intendedIntake || "—"}</p>
            </div>
            {form.preferredInstitution ? (
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Preferred Institution
                </p>
                <p className="mt-1 font-medium text-navy-950">{form.preferredInstitution}</p>
              </div>
            ) : null}
          </div>

          <div className="rounded-xl border border-gold-500/40 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-navy-950">Privacy &amp; Non-Guarantee Notice</p>
            <p className="mt-1">
              Submitting this form is a request for educational consultancy guidance only. It does
              not guarantee university admission, scholarship funding, or visa approval.
            </p>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-900">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => updateField("consent", e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-950 focus:ring-gold-500"
              />
              <span>
                I confirm that the information provided is accurate and I consent to Imperial Route
                reviewing this request to respond with educational consultancy guidance.{" "}
                <span className="text-red-700">*</span>
              </span>
            </label>
            {fieldErrors.consent ? (
              <p className="mt-1.5 text-xs font-medium text-red-700">{fieldErrors.consent}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-navy-950 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <div />
        )}

        {currentStep < 5 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gold-500 px-6 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gold-500 px-6 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-600 disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>Submit Application Request</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
