import { ButtonLink } from "../components/ButtonLink";
import { CardGrid } from "../components/CardGrid";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { pageMeta, services } from "../content/siteContent";

const detailNotes: Record<string, string> = {
  "Business readiness assessment":
    "A structured review of current business status, ownership details, registrations, tax identifiers, service offerings, experience, and readiness gaps.",
  "Startup and entity formation coordination":
    "Support for collecting business facts and coordinating formation-related legal work with the partnered legal firm.",
  "Legal partner coordination":
    "A referral and coordination path for legal advice, formation documents, operating agreements, service agreements, compliance language, and related legal matters.",
  "SAM.gov readiness guidance":
    "Education around the information commonly needed before registration, including business details, points of contact, entity records, and preparation tasks.",
  "UEI preparation education":
    "Plain-language explanation of UEI readiness and the business information clients should organize before moving forward.",
  "NAICS and industry code support":
    "Research support to identify relevant code categories based on the company's products, services, and industry focus.",
  "Capability statement preparation":
    "Development of a practical one-page company profile with core competencies, differentiators, company data, and relevant experience.",
  "Veteran-owned business readiness":
    "Readiness support for veteran-owned businesses preparing to review public veteran-business resources and certification pathways.",
  "SBA/VA resource guidance":
    "Direction toward public resources, training, and agency information so clients can make better-informed next-step decisions.",
  "Compliance education":
    "Basic educational one-pagers for readiness topics, with legal drafting and legal interpretation handled through the legal partner.",
  "Contracting-readiness roadmap":
    "A prioritized next-step plan showing completed items, unresolved gaps, legal coordination needs, and registration preparation tasks."
};

export function ServicesPage() {
  return (
    <>
      <Seo {...pageMeta.services} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Services</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">Readiness support before opportunity pursuit.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            Services are designed to help clients understand requirements, organize information, prepare materials, and coordinate legal needs.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardGrid items={services} />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Detailed service areas" title="What each service helps organize." />
          <div className="mt-10 grid gap-5">
            {services.map((service) => (
              <article className="rounded-lg border border-steel-200 bg-white p-6 shadow-sm" key={service.title}>
                <h2 className="text-xl font-bold text-navy-950">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-steel-700">{detailNotes[service.title]}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-6 rounded-lg border border-gold-100 bg-gold-100/70 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <Disclaimer />
            <ButtonLink href="/get-started">Start Readiness Assessment</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
