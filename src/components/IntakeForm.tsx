import { UploadCloud } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { submitReadinessAssessment } from "../lib/emailSubmission";
import {
  businessStageOptions,
  emptyIntakeForm,
  entityTypeOptions,
  type IntakeFormData,
  validateIntakeForm,
  veteranStatusOptions,
  yesNoOptions
} from "../lib/intakeValidation";

type FieldName = keyof IntakeFormData;

function SelectField({
  label,
  name,
  value,
  options,
  error,
  onChange
}: {
  label: string;
  name: FieldName;
  value: string;
  options: readonly string[];
  error?: string;
  onChange: (name: FieldName, value: string) => void;
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <select className="field-input" name={name} value={value} onChange={(event) => onChange(name, event.target.value)}>
        <option value="">Select one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="mt-2 block text-sm text-red-700">{error}</span> : null}
    </label>
  );
}

function TextField({
  label,
  name,
  value,
  type = "text",
  error,
  onChange
}: {
  label: string;
  name: FieldName;
  value: string;
  type?: string;
  error?: string;
  onChange: (name: FieldName, value: string) => void;
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <input className="field-input" name={name} type={type} value={value} onChange={(event) => onChange(name, event.target.value)} />
      {error ? <span className="mt-2 block text-sm text-red-700">{error}</span> : null}
    </label>
  );
}

function TextAreaField({
  label,
  name,
  value,
  error,
  onChange
}: {
  label: string;
  name: FieldName;
  value: string;
  error?: string;
  onChange: (name: FieldName, value: string) => void;
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <textarea
        className="field-input min-h-28 resize-y"
        name={name}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
      />
      {error ? <span className="mt-2 block text-sm text-red-700">{error}</span> : null}
    </label>
  );
}

export function IntakeForm() {
  const [formData, setFormData] = useState<IntakeFormData>(emptyIntakeForm);
  const [submitted, setSubmitted] = useState(false);
  const [submissionMode, setSubmissionMode] = useState<"endpoint" | "mailto" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<ReturnType<typeof validateIntakeForm>["errors"]>({});

  const registrationQuestions = useMemo(
    () => [
      { label: "Do you have an EIN?", name: "hasEin" as const },
      { label: "Are you registered in SAM.gov?", name: "registeredSam" as const },
      { label: "Do you have a UEI?", name: "hasUei" as const },
      { label: "Do you have a capability statement?", name: "hasCapabilityStatement" as const },
      { label: "Do you know your NAICS codes?", name: "knowsNaics" as const }
    ],
    []
  );

  function updateField(name: FieldName, value: string) {
    setFormData((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
    setSubmitError("");
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateIntakeForm(formData);
    setErrors(result.errors);

    if (!result.valid) {
      setSubmitted(false);
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const submission = await submitReadinessAssessment(formData);
      setSubmissionMode(submission.mode);
      setSubmitted(true);
    } catch {
      setSubmitted(false);
      setSubmitError("We could not send the readiness assessment. Please try again or contact us directly by email.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="rounded-lg border border-steel-200 bg-white p-5 shadow-soft md:p-8" onSubmit={handleSubmit}>
      {submitted ? (
        <div className="mb-6 rounded border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800">
          {submissionMode === "mailto"
            ? "Your email client opened with the readiness assessment summary. Send that email to complete submission."
            : "Readiness assessment sent. The team will review your information and follow up."}
        </div>
      ) : null}
      {submitError ? <div className="mb-6 rounded border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">{submitError}</div> : null}

      <div className="grid gap-5 md:grid-cols-2">
        <TextField error={errors.fullName} label="Full name" name="fullName" onChange={updateField} value={formData.fullName} />
        <TextField label="Business name" name="businessName" onChange={updateField} value={formData.businessName} />
        <TextField error={errors.email} label="Email" name="email" onChange={updateField} type="email" value={formData.email} />
        <TextField error={errors.phone} label="Phone" name="phone" onChange={updateField} type="tel" value={formData.phone} />
        <SelectField
          label="Veteran status"
          name="veteranStatus"
          onChange={updateField}
          options={veteranStatusOptions}
          value={formData.veteranStatus}
        />
        <SelectField
          error={errors.businessStage}
          label="Business stage"
          name="businessStage"
          onChange={updateField}
          options={businessStageOptions}
          value={formData.businessStage}
        />
        <SelectField label="Entity type" name="entityType" onChange={updateField} options={entityTypeOptions} value={formData.entityType} />
        {registrationQuestions.map((question) => (
          <SelectField
            key={question.name}
            label={question.label}
            name={question.name}
            onChange={updateField}
            options={yesNoOptions}
            value={formData[question.name]}
          />
        ))}
      </div>

      <div className="mt-5 grid gap-5">
        <TextAreaField
          error={errors.productServiceDescription}
          label="Product or service description"
          name="productServiceDescription"
          onChange={updateField}
          value={formData.productServiceDescription}
        />
        <TextAreaField label="Target government agencies, if known" name="targetAgencies" onChange={updateField} value={formData.targetAgencies} />
        <TextAreaField label="Past performance or relevant experience" name="pastPerformance" onChange={updateField} value={formData.pastPerformance} />
        <TextAreaField label="Certifications currently held" name="certifications" onChange={updateField} value={formData.certifications} />
        <TextAreaField
          error={errors.mainHelpNeeded}
          label="Main help needed"
          name="mainHelpNeeded"
          onChange={updateField}
          value={formData.mainHelpNeeded}
        />
      </div>

      <label className="mt-6 block rounded-lg border border-dashed border-steel-200 bg-steel-100/70 p-5 text-center">
        <UploadCloud aria-hidden="true" className="mx-auto h-8 w-8 text-steel-700" />
        <span className="mt-2 block text-sm font-semibold text-navy-900">Upload supporting documents</span>
        <span className="mt-1 block text-xs text-steel-700">Placeholder field for business documents, capability drafts, or registrations.</span>
        <input className="sr-only" type="file" />
      </label>

      <label className="mt-6 flex gap-3 rounded border border-steel-200 bg-steel-100/70 p-4">
        <input
          checked={formData.disclaimerAcknowledged}
          className="mt-1 h-4 w-4 rounded border-steel-500 text-gold-500 focus:ring-gold-500"
          onChange={(event) => {
            setFormData((current) => ({ ...current, disclaimerAcknowledged: event.target.checked }));
            if (errors.disclaimerAcknowledged) {
              setErrors((current) => {
                const next = { ...current };
                delete next.disclaimerAcknowledged;
                return next;
              });
            }
          }}
          type="checkbox"
        />
        <span className="text-sm leading-6 text-navy-900">
          I acknowledge that these services do not guarantee contract awards and that legal services are provided through the partnered legal firm
          where applicable.
          {errors.disclaimerAcknowledged ? <span className="mt-2 block text-red-700">{errors.disclaimerAcknowledged}</span> : null}
        </span>
      </label>

      <button
        className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center rounded bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
        disabled={submitting}
        type="submit"
      >
        {submitting ? "Sending Assessment..." : "Submit Readiness Assessment"}
      </button>
    </form>
  );
}
