import { company } from "../content/siteContent";
import type { IntakeFormData } from "./intakeValidation";

type AssessmentEmail = {
  subject: string;
  body: string;
};

type SubmitOptions = {
  endpoint?: string;
  recipientEmail?: string;
  fetchImpl?: typeof fetch;
  openMailClient?: (url: string) => void;
};

type SubmitResult = {
  mode: "endpoint" | "mailto";
};

const fallbackRecipient = company.email;

const fieldLabels: Array<[keyof IntakeFormData, string]> = [
  ["fullName", "Full name"],
  ["businessName", "Business name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["veteranStatus", "Veteran status"],
  ["businessStage", "Business stage"],
  ["entityType", "Entity type"],
  ["hasEin", "Has EIN"],
  ["registeredSam", "Registered in SAM.gov"],
  ["hasUei", "Has UEI"],
  ["hasCapabilityStatement", "Has capability statement"],
  ["knowsNaics", "Knows NAICS codes"],
  ["productServiceDescription", "Product or service description"],
  ["targetAgencies", "Target government agencies"],
  ["pastPerformance", "Past performance or relevant experience"],
  ["certifications", "Certifications currently held"],
  ["mainHelpNeeded", "Main help needed"]
];

function readEnvValue(key: string): string {
  return (import.meta.env[key] as string | undefined)?.trim() ?? "";
}

function encodeMailtoAddress(email: string): string {
  return encodeURIComponent(email.trim());
}

export function getEmailSubmissionConfig() {
  return {
    endpoint: readEnvValue("VITE_INTAKE_FORM_ENDPOINT"),
    recipientEmail: readEnvValue("VITE_INTAKE_RECIPIENT_EMAIL") || fallbackRecipient
  };
}

export function buildAssessmentEmail(data: IntakeFormData): AssessmentEmail {
  const subject = `Starter Legacy Readiness Assessment - ${data.fullName.trim() || "New Intake"}`;
  const lines = [
    "New Starter Legacy readiness assessment submitted.",
    "",
    ...fieldLabels.map(([key, label]) => `${label}: ${String(data[key] || "Not provided")}`),
    "",
    "Acknowledgement: Services do not guarantee contract awards."
  ];

  return {
    subject,
    body: lines.join("\n")
  };
}

export async function submitReadinessAssessment(data: IntakeFormData, options: SubmitOptions = {}): Promise<SubmitResult> {
  const config = getEmailSubmissionConfig();
  const endpoint = options.endpoint ?? config.endpoint;
  const recipientEmail = options.recipientEmail ?? config.recipientEmail;
  const fetchImpl = options.fetchImpl ?? fetch;
  const openMailClient = options.openMailClient ?? ((url: string) => window.location.assign(url));
  const email = buildAssessmentEmail(data);

  if (endpoint) {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        subject: email.subject,
        recipientEmail,
        formType: "readiness-assessment",
        fields: data,
        message: email.body
      })
    });

    if (!response.ok) {
      throw new Error("Readiness assessment could not be sent.");
    }

    return { mode: "endpoint" };
  }

  const mailtoUrl = `mailto:${encodeMailtoAddress(recipientEmail)}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`;
  openMailClient(mailtoUrl);

  return { mode: "mailto" };
}
