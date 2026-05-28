export const veteranStatusOptions = ["Veteran", "Active Duty", "Military Spouse", "Civilian", "Prefer not to say"] as const;
export const businessStageOptions = ["Idea only", "Formed business", "Operating business", "Existing contractor", "Not sure"] as const;
export const entityTypeOptions = ["LLC", "Corporation", "Sole proprietor", "Nonprofit", "Not formed yet", "Not sure"] as const;
export const yesNoOptions = ["Yes", "No", "Not sure"] as const;

export type IntakeFormData = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  veteranStatus: string;
  businessStage: string;
  entityType: string;
  hasEin: string;
  registeredSam: string;
  hasUei: string;
  hasCapabilityStatement: string;
  knowsNaics: string;
  productServiceDescription: string;
  targetAgencies: string;
  pastPerformance: string;
  certifications: string;
  mainHelpNeeded: string;
  disclaimerAcknowledged: boolean;
};

export type IntakeValidationResult = {
  valid: boolean;
  errors: Partial<Record<keyof IntakeFormData, string>>;
};

export const emptyIntakeForm: IntakeFormData = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  veteranStatus: "",
  businessStage: "",
  entityType: "",
  hasEin: "",
  registeredSam: "",
  hasUei: "",
  hasCapabilityStatement: "",
  knowsNaics: "",
  productServiceDescription: "",
  targetAgencies: "",
  pastPerformance: "",
  certifications: "",
  mainHelpNeeded: "",
  disclaimerAcknowledged: false
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateIntakeForm(data: IntakeFormData): IntakeValidationResult {
  const errors: IntakeValidationResult["errors"] = {};

  if (!data.fullName.trim()) errors.fullName = "Full name is required.";
  if (!emailPattern.test(data.email.trim())) errors.email = "A valid email is required.";
  if (!data.phone.trim()) errors.phone = "Phone number is required.";
  if (!data.businessStage) errors.businessStage = "Select a business stage.";
  if (!data.productServiceDescription.trim()) {
    errors.productServiceDescription = "Describe the product or service.";
  }
  if (!data.mainHelpNeeded.trim()) errors.mainHelpNeeded = "Tell us what help you need.";
  if (!data.disclaimerAcknowledged) {
    errors.disclaimerAcknowledged = "Acknowledge that services do not guarantee contract awards.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}
