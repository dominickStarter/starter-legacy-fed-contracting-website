import { describe, expect, it } from "vitest";
import { emptyIntakeForm, validateIntakeForm } from "../src/lib/intakeValidation";

describe("intake validation", () => {
  it("requires contact details, business status, help needed, and award disclaimer acknowledgement", () => {
    const result = validateIntakeForm(emptyIntakeForm);

    expect(result.valid).toBe(false);
    expect(result.errors.fullName).toBe("Full name is required.");
    expect(result.errors.email).toBe("A valid email is required.");
    expect(result.errors.phone).toBe("Phone number is required.");
    expect(result.errors.businessStage).toBe("Select a business stage.");
    expect(result.errors.productServiceDescription).toBe("Describe the product or service.");
    expect(result.errors.mainHelpNeeded).toBe("Tell us what help you need.");
    expect(result.errors.disclaimerAcknowledged).toBe("Acknowledge that services do not guarantee contract awards.");
  });

  it("accepts a complete readiness assessment payload", () => {
    const result = validateIntakeForm({
      ...emptyIntakeForm,
      fullName: "Jordan Smith",
      businessName: "Smith Logistics LLC",
      email: "jordan@example.com",
      phone: "555-0100",
      veteranStatus: "Veteran",
      businessStage: "Operating business",
      entityType: "LLC",
      hasEin: "Yes",
      registeredSam: "No",
      hasUei: "No",
      hasCapabilityStatement: "No",
      knowsNaics: "Not sure",
      productServiceDescription: "Facilities support and logistics coordination.",
      targetAgencies: "Department of Veterans Affairs",
      pastPerformance: "Commercial facilities support contracts.",
      certifications: "None",
      mainHelpNeeded: "Registration readiness and capability statement support.",
      disclaimerAcknowledged: true
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });
});
