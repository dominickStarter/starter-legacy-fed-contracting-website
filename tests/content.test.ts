import { describe, expect, it } from "vitest";
import {
  audienceCards,
  disclaimer,
  navigation,
  processSteps,
  serviceTiers,
  services
} from "../src/content/siteContent";

const forbiddenPromiseLanguage = /\b(guaranteed|win contracts|land contracts|secure contracts)\b/i;

describe("site content", () => {
  it("defines all required navigation pages", () => {
    expect(navigation.map((item) => item.label)).toEqual([
      "Home",
      "About",
      "Services",
      "Process",
      "Legal Support",
      "Resources",
      "Get Started",
      "Contact"
    ]);
  });

  it("keeps core messaging inside the contracting-readiness boundary", () => {
    const allCopy = JSON.stringify({
      audienceCards,
      disclaimer,
      processSteps,
      serviceTiers,
      services
    });

    expect(allCopy).not.toMatch(forbiddenPromiseLanguage);
    expect(disclaimer).toContain("We do not guarantee contract awards");
    expect(disclaimer).toContain("provide legal advice directly");
    expect(disclaimer).toContain("submit bids on behalf of clients");
  });

  it("includes the requested services and service tiers", () => {
    expect(services.map((service) => service.title)).toEqual(
      expect.arrayContaining([
        "Business readiness assessment",
        "Startup and entity formation coordination",
        "Legal partner coordination",
        "SAM.gov readiness guidance",
        "UEI preparation education",
        "NAICS and industry code support",
        "Capability statement preparation",
        "Veteran-owned business readiness",
        "SBA/VA resource guidance",
        "Compliance education",
        "Contracting-readiness roadmap"
      ])
    );

    expect(serviceTiers.map((tier) => tier.name)).toEqual(["Basic Plan", "Pro Plan", "Premium Plan"]);
  });
});
