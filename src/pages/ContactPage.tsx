import { ButtonLink } from "../components/ButtonLink";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { company, pageMeta } from "../content/siteContent";

export function ContactPage() {
  return (
    <>
      <Seo {...pageMeta.contact} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Contact</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">Schedule a readiness conversation.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            Contact the team to discuss business readiness, setup coordination, and the intake process.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="rounded-lg border border-steel-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-navy-950">{company.name}</h2>
            <div className="mt-5 space-y-4 text-sm leading-6 text-steel-700">
              <p>
                <strong className="text-navy-900">Email:</strong> {company.email}
              </p>
              <p>
                <strong className="text-navy-900">Phone:</strong> {company.phone}
              </p>
              <p>
                <strong className="text-navy-900">Location:</strong> {company.location}
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/get-started">Start Readiness Assessment</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Review Services
              </ButtonLink>
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Before the call"
              title="Helpful details to have ready."
              description="Bring your business name, entity status, EIN status, SAM.gov status, product or service description, relevant experience, certifications, and the main area where you need help."
            />
            <div className="mt-8">
              <Disclaimer />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
