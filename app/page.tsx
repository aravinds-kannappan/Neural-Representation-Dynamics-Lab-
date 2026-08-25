import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="dot" />
              <span className="eyebrow">
                Research group / est. 2026
              </span>
            </div>
            <h1 className="serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-ivory">
              The internal life of
              <br />
              <span className="italic text-cream/90">
                neural representations.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg text-ivory/70 leading-relaxed">
              The Neural Representation Dynamics Lab studies how neural
              networks represent, transform, and use structured information
              internally. Our current research is a mechanistic account of
              positional representations in Vision Transformers.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/research"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ivory text-ink text-[12px] tracking-wider2 uppercase hover:bg-cream transition-colors"
              >
                Read the research
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/people"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-ivory/25 text-ivory text-[12px] tracking-wider2 uppercase hover:border-ivory/60 transition-colors"
              >
                Meet the researchers
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 -z-0 bg-grid-fade opacity-70 rounded-full" />
            <div className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] flex items-center justify-center">
              <Logo className="w-full h-full text-ivory" />
              <div className="pointer-events-none absolute inset-0 rounded-full border border-ivory/8" />
            </div>
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-6xl" />

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 py-24">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10 md:gap-16">
          <div>
            <div className="eyebrow">Mission</div>
          </div>
          <div className="prose-nrdl max-w-3xl">
            <p>
              We are primarily interested in{" "}
              <span className="text-ivory">mechanistic interpretability</span>,{" "}
              <span className="text-ivory">representation geometry</span>, and
              understanding how internal computational mechanisms give rise to
              observable model behavior.
            </p>
            <p>
              The lab is intentionally research-driven. Members are encouraged
              to develop their own questions, run experiments, challenge
              existing hypotheses, and pursue directions that can eventually
              become independent research projects.
            </p>
            <p>
              Positional representations in Vision Transformers are our
              initial case study. The broader research is concerned with the
              dynamics and structure of neural representations in general.
            </p>
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-6xl" />

      {/* Program */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 py-24">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10 md:gap-16">
          <div>
            <div className="eyebrow">Program</div>
            <h2 className="serif text-3xl md:text-4xl text-ivory mt-4">
              From observation to mechanism to cause.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                step: "01",
                title: "Observe",
                body: "Characterize how internal representations differ across architectures and inputs.",
              },
              {
                step: "02",
                title: "Decompose",
                body: "Identify the components, features, and heads that produce those representations.",
              },
              {
                step: "03",
                title: "Intervene",
                body: "Establish causality with ablations and targeted interventions.",
              },
              {
                step: "04",
                title: "Explain",
                body: "Connect mechanisms to observable downstream behavior.",
              },
            ].map((s) => (
              <div key={s.step} className="card p-6">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] tracking-wider3 text-dim">
                    {s.step}
                  </div>
                  <div className="w-8 h-px bg-accent/50" />
                </div>
                <div className="serif text-2xl text-ivory mt-6">{s.title}</div>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline mx-auto max-w-6xl" />

      {/* Featured directions */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 py-24">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow">Current focus</div>
            <h2 className="serif text-3xl md:text-4xl text-ivory mt-3">
              Positional representations in Vision Transformers.
            </h2>
          </div>
          <Link
            href="/research"
            className="hidden md:inline text-[12px] tracking-wider2 uppercase text-muted hover:text-ivory link-underline"
          >
            All research
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              tag: "Active",
              title: "APE vs. RoPE",
              body: "Explicit positional features under APE; dynamically regenerated spatial structure under RoPE.",
            },
            {
              tag: "Developing",
              title: "Decomposing APE",
              body: "How row and column selective features form across layers and which components produce them.",
            },
            {
              tag: "Developing",
              title: "Decomposing RoPE",
              body: "Where positional information originates and how it is carried across layers by attention.",
            },
          ].map((d) => (
            <Link
              key={d.title}
              href="/research"
              className="card p-6 block group"
            >
              <div className="flex items-center justify-between">
                <span className="chip">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {d.tag}
                </span>
                <svg
                  className="text-dim group-hover:text-ivory transition-colors"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M7 17L17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="serif text-2xl text-ivory mt-6">{d.title}</div>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {d.body}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-24">
        <div className="card p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="eyebrow">Interested?</div>
            <div className="serif text-2xl md:text-3xl text-ivory mt-3 max-w-xl">
              We collaborate with researchers who want to bring their own
              questions and pursue them alongside ours.
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ivory text-ink text-[12px] tracking-wider2 uppercase hover:bg-cream transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
