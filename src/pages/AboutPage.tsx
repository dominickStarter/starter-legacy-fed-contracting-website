import { ButtonLink } from "../components/ButtonLink";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { company, pageMeta } from "../content/siteContent";

export function AboutPage() {
  return (
    <>
      <Seo {...pageMeta.about} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">About</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">Practical readiness guidance for owners who want a clear starting point.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            {company.name} helps veterans, civilians, entrepreneurs, and small businesses understand the setup work needed before pursuing government
            contracting opportunities.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeader
            eyebrow="Our role"
            title="We organize the business-readiness side."
            description="The company focuses on education, preparation, document organization, registration readiness, capability materials, and coordination. It does not act as a law firm, make legal determinations, or promise public-sector work."
          />
          <div className="grid gap-5">
            {[
              "Translate the setup process into plain, practical steps.",
              "Help clients identify missing business information and preparation gaps.",
              "Coordinate legal needs with the partnered legal firm where applicable.",
              "Create a written roadmap clients can use to keep moving in an organized way."
            ].map((item) => (
              <div className="rounded-lg border border-steel-200 bg-white p-5 shadow-sm" key={item}>
                <p className="font-semibold leading-7 text-navy-900">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeader
              eyebrow="Values"
              title="Clear, honest, and readiness-first."
              description="The tone is intentionally direct. Clients should understand what is complete, what is missing, and what must be handled by qualified legal professionals."
            />
            <div className="mt-8">
              <ButtonLink href="/get-started">Start Readiness Assessment</ButtonLink>
            </div>
          </div>
          <Disclaimer />
        </div>
      </section>
    </>
  );
}
