import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonLink } from "../components/ButtonLink";
import { CardGrid } from "../components/CardGrid";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { audienceCards, company, pageMeta, processSteps, serviceTiers, services } from "../content/siteContent";

export function HomePage() {
  return (
    <>
      <Seo {...pageMeta.home} />
      <section className="bg-navy-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Government contracting readiness</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              Helping businesses become government-contract-ready.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel-200">
              {company.name} guides veterans, civilians, entrepreneurs, and small businesses through readiness, setup, registration preparation,
              and compliance coordination before they pursue public-sector opportunities.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/get-started">Start Readiness Assessment</ButtonLink>
              <ButtonLink href="/contact" icon="calendar" variant="light">
                Schedule a Consultation
              </ButtonLink>
            </div>
            <div className="mt-8 max-w-2xl">
              <Disclaimer tone="dark" />
            </div>
          </div>
          <div className="relative">
            <img
              alt="Readiness documents and dashboard for business setup"
              className="aspect-[4/3] w-full rounded-lg border border-white/10 object-cover shadow-2xl"
              src="/readiness-visual.svg"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/15 bg-navy-950/90 p-4 backdrop-blur">
              <p className="text-sm font-bold text-gold-400">Readiness focus</p>
              <p className="mt-1 text-sm leading-6 text-steel-200">
                Registration preparation, capability materials, code research support, and organized next steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <SectionHeader
            eyebrow="The problem"
            title="Many capable business owners do not know where to start."
            description="Owners often hear about federal contracting before their business information is organized. They may not know which registrations matter, what codes apply, what documents are required, or whether their business is ready for the next step."
          />
          <div className="grid gap-4">
            {["Registrations and identifiers are unclear", "Business documents are scattered", "Industry codes need research", "Capability materials are incomplete"].map(
              (item) => (
                <div className="flex gap-3 rounded-lg border border-steel-200 bg-steel-100/60 p-4" key={item}>
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                  <p className="font-semibold text-navy-900">{item}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="The solution"
            title="A structured readiness pathway before opportunity pursuit."
            description="We help clients understand requirements, organize business information, prepare basic materials, and coordinate legal support when the issue belongs with the partnered legal firm."
          />
          <div className="mt-10">
            <CardGrid items={audienceCards} />
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader align="center" eyebrow="Readiness pipeline" title="Six steps from intake to roadmap." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <article className="rounded-lg border border-white/10 bg-white/10 p-6" key={step.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded bg-gold-500 text-sm font-black text-navy-950">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-steel-200">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Services preview"
              title="Practical support for setup, organization, and readiness."
              description="Services are built around preparation and education, not promises of contract awards or direct legal advice."
            />
            <ButtonLink href="/services" variant="secondary">
              View Services
            </ButtonLink>
          </div>
          <div className="mt-10">
            <CardGrid items={services.slice(0, 9)} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader align="center" eyebrow="Service tiers" title="Choose the readiness depth that fits the business stage." />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {serviceTiers.map((tier) => (
              <article
                className={`rounded-lg border p-6 ${tier.emphasized ? "border-gold-500 bg-navy-950 text-white shadow-soft" : "border-steel-200 bg-white text-navy-900"}`}
                key={tier.name}
              >
                <h3 className="text-2xl font-bold">{tier.name}</h3>
                <p className={`mt-3 text-sm leading-6 ${tier.emphasized ? "text-steel-200" : "text-steel-700"}`}>{tier.description}</p>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li className="flex gap-3 text-sm" key={feature}>
                      <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-gold-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeader
            eyebrow="Legal partner"
            title={`Legal services are handled by ${company.legalPartner}.`}
            description={`${company.name} coordinates the business readiness side. The legal firm handles legal duties such as entity formation, operating agreements, service agreements, compliance language, and other legal matters.`}
          />
          <div className="rounded-lg border border-steel-200 bg-white p-6 shadow-sm">
            <Disclaimer />
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Start with intake</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Find out what your business needs before pursuing government contracts.</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-steel-200">
              Complete a one-page readiness form covering your business, service area, registrations, certifications, experience, goals, and current
              readiness level.
            </p>
          </div>
          <Link
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded bg-gold-500 px-6 py-3 text-sm font-bold text-navy-950 transition hover:bg-gold-400"
            to="/get-started"
          >
            Start Readiness Assessment
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
