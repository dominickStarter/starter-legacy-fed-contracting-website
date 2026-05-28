import { describe, expect, it, vi } from "vitest";
import { emptyIntakeForm } from "../src/lib/intakeValidation";
import { buildAssessmentEmail, submitReadinessAssessment } from "../src/lib/emailSubmission";

const completeAssessment = {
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
};

describe("email submission", () => {
  it("formats a readable readiness assessment email body", () => {
    const email = buildAssessmentEmail(completeAssessment);

    expect(email.subject).toBe("Starter Legacy Readiness Assessment - Jordan Smith");
    expect(email.body).toContain("Full name: Jordan Smith");
    expect(email.body).toContain("Business name: Smith Logistics LLC");
    expect(email.body).toContain("Product or service description: Facilities support and logistics coordination.");
    expect(email.body).toContain("Acknowledgement: Services do not guarantee contract awards.");
  });

  it("posts the assessment to a configured form endpoint", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true });

    const result = await submitReadinessAssessment(completeAssessment, {
      endpoint: "https://example.com/forms/intake",
      recipientEmail: "intake@example.com",
      fetchImpl,
      openMailClient: vi.fn()
    });

    expect(result.mode).toBe("endpoint");
    expect(fetchImpl).toHaveBeenCalledWith(
      "https://example.com/forms/intake",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" }
      })
    );
  });

  it("opens a mailto fallback when no endpoint is configured", async () => {
    const openMailClient = vi.fn();

    const result = await submitReadinessAssessment(completeAssessment, {
      endpoint: "",
      recipientEmail: "intake@example.com",
      fetchImpl: vi.fn(),
      openMailClient
    });

    expect(result.mode).toBe("mailto");
    expect(openMailClient).toHaveBeenCalledWith(expect.stringContaining("mailto:intake%40example.com"));
    expect(openMailClient).toHaveBeenCalledWith(expect.stringContaining("subject=Starter%20Legacy%20Readiness%20Assessment"));
  });

  it("surfaces endpoint failures", async () => {
    await expect(
      submitReadinessAssessment(completeAssessment, {
        endpoint: "https://example.com/forms/intake",
        recipientEmail: "intake@example.com",
        fetchImpl: vi.fn().mockResolvedValue({ ok: false, status: 500 }),
        openMailClient: vi.fn()
      })
    ).rejects.toThrow("Readiness assessment could not be sent.");
  });
});
