import { ButtonLink } from "../components/ButtonLink";
import { CardGrid } from "../components/CardGrid";
import { Disclaimer } from "../components/Disclaimer";
import { Seo } from "../components/Seo";
import { SectionHeader } from "../components/SectionHeader";
import { pageMeta, resourceItems } from "../content/siteContent";

export function ResourcesPage() {
  return (
    <>
      <Seo {...pageMeta.resources} />
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Resources</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">Readiness resources for better-prepared next steps.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel-200">
            Use these topics to organize your thinking before registration activity, legal coordination, or capability material development.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Education"
            title="Start with the basics."
            description="These resource areas are educational and directional. They do not replace legal advice, government guidance, or agency-specific requirements."
          />
          <div className="mt-10">
            <CardGrid columns="four" items={resourceItems} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <Disclaimer />
          <ButtonLink href="/services" variant="secondary">
            Review Services
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
