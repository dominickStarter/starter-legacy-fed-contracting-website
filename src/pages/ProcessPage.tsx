import { ButtonLink } from "../components/ButtonLink";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { pageMeta } from "../content/siteContent";

const clientJourney = [
  {
    title: "Complete readiness intake",
    description: "The client submits a readiness form covering ownership, business stage, entity type, registrations, services, experience, and goals."
  },
  {
    title: "Review business status and goals",
    description: "We review the current business profile and clarify the practical objectives behind government contracting preparation."
  },
  {
    title: "Identify missing setup items",
    description: "The review highlights missing records, unclear identifiers, incomplete documents, code questions, and registration preparation gaps."
  },
  {
    title: "Coordinate legal needs with partner firm",
    description: "Legal duties and legal advice are routed to the partnered legal firm when formation, agreements, or compliance language are needed."
  },
  {
    title: "Prepare registration and readiness materials",
    description: "We help organize SAM.gov readiness information, UEI preparation concepts, capability statement content, and code research support."
  },
  {
    title: "Build client roadmap for next steps",
    description: "The client receives a structured roadmap showing what is complete, what remains open, and which resources may help next."
  }
];

export function ProcessPage() {
  return (
    <>
      <Seo {...pageMeta.process} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Process</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">A clear path from intake to readiness roadmap.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            Each step is designed to reduce confusion and keep legal, registration, and readiness responsibilities in the right lane.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader align="center" eyebrow="Client journey" title="Six practical steps." />
          <div className="mt-10 space-y-5">
            {clientJourney.map((step, index) => (
              <article className="grid gap-5 rounded-lg border border-steel-200 bg-white p-6 shadow-sm md:grid-cols-[auto_1fr]" key={step.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded bg-navy-950 text-lg font-black text-gold-400">
                  {index + 1}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-navy-950">{step.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-steel-700">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-6 rounded-lg border border-steel-200 bg-white p-6 md:grid-cols-[1fr_auto] md:items-center">
            <Disclaimer />
            <ButtonLink href="/get-started">Begin Intake</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
