import { ButtonLink } from "../components/ButtonLink";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { company, pageMeta } from "../content/siteContent";

const legalItems = [
  "Entity formation documents",
  "Operating agreements and governance documents",
  "Service agreements and client-facing legal documents",
  "Compliance language and risk-related legal guidance",
  "Legal advice related to formation, agreements, and obligations"
];

export function LegalPartnerPage() {
  return (
    <>
      <Seo {...pageMeta.legal} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Legal support</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">Business readiness and legal services stay clearly separated.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            {company.name} handles readiness education and coordination. Legal services are provided by {company.legalPartner} where applicable.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <SectionHeader
            eyebrow="How coordination works"
            title="The right work goes to the right professional."
            description="Readiness work can include organizing information, identifying gaps, preparing non-legal materials, and helping clients understand the setup pathway. Legal duties are referred to the legal partner and are not performed directly by this company."
          />
          <div className="rounded-lg border border-steel-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950">Examples handled through the legal partner</h2>
            <ul className="mt-5 space-y-3">
              {legalItems.map((item) => (
                <li className="rounded border border-steel-200 bg-steel-100/70 px-4 py-3 text-sm font-semibold text-navy-900" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <Disclaimer />
          <ButtonLink href="/get-started">Start Readiness Assessment</ButtonLink>
        </div>
      </section>
    </>
  );
}
