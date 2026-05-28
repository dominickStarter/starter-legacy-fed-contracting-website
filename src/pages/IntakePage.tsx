import { Disclaimer } from "../components/Disclaimer";
import { IntakeForm } from "../components/IntakeForm";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { pageMeta } from "../content/siteContent";

export function IntakePage() {
  return (
    <>
      <Seo {...pageMeta.intake} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Get started</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">Submit a readiness assessment.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            Share the business basics, current registrations, certifications, experience, and main areas where support is needed.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
          <div>
            <SectionHeader
              eyebrow="Intake form"
              title="One form to understand current readiness."
              description="The assessment helps identify what is already organized and what needs attention before pursuing government contracting opportunities."
            />
            <div className="mt-8">
              <Disclaimer />
            </div>
          </div>
          <IntakeForm />
        </div>
      </section>
    </>
  );
}
