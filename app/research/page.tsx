import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Current NRDL research directions: mechanistic interpretability of positional representations in Vision Transformers, including APE vs. RoPE, decomposition of each, and downstream consequences.",
};

const directions = [
  {
    id: "ape-vs-rope",
    number: "01",
    status: "Active · Primary",
    title: "APE vs. RoPE",
    lede: "Understanding how positional information is represented differently under absolute and rotary positional embeddings.",
    body: [
      "We have found evidence that APE and RoPE produce substantially different internal representations of positional information.",
      "In APE models, we identify explicit positional features in the residual stream, including highly structured row and column selective features. Ablating these features causally reduces spatial organization measured by SSDC under RPI.",
      "In RoPE models, the representation appears substantially less explicit. Instead, attention outputs themselves contain spatially structured and linearly decodable positional information. Ablating attention removes many of the positional features identified in the residual stream, and interventions suggest that attention plays a central role in maintaining spatial organization across layers.",
      "We are currently investigating whether RoPE produces positional structure dynamically through the attention computation, and how this structure is regenerated across layers.",
    ],
  },
  {
    id: "mech-ape",
    number: "02",
    status: "Future · Developing",
    title: "Mechanistic decomposition of APE",
    lede: "How do the explicit row and column selective features in APE models actually form?",
    body: [],
    bullets: [
      "Trace the formation of row and column features across layers.",
      "Identify which components contribute to their formation.",
      "Identify attention heads associated with row and column structure.",
      "Determine whether specific heads or MLP features causally construct these representations.",
      "Understand how learned positional embeddings are transformed into explicit positional features.",
    ],
  },
  {
    id: "mech-rope",
    number: "03",
    status: "High priority · Future",
    title: "Mechanistic decomposition of RoPE",
    lede: "Where exactly do positional information and spatial structure in RoPE models come from?",
    body: [],
    bullets: [
      "Identify positional attention heads.",
      "Directly intervene on RoPE position information.",
      "Trace the formation of spatially structured attention outputs.",
      "Determine whether positional information is distributed across many heads or concentrated in specific heads.",
      "Understand how spatial structure is regenerated across layers.",
      "Identify causal pathways from RoPE to attention to positional information to residual representations.",
    ],
  },
  {
    id: "downstream",
    number: "04",
    status: "Future",
    title: "Downstream consequences",
    lede: "Do the different internal mechanisms used by APE and RoPE produce meaningful differences in model behavior?",
    body: [
      "The goal is not simply to demonstrate a behavioral difference, but to connect that difference to the internal mechanisms identified in the previous directions.",
    ],
    bullets: [
      "Resolution extrapolation.",
      "Robustness.",
      "Spatial generalization.",
      "Other behaviors that can be mechanistically connected to positional representation.",
    ],
  },
];

export default function ResearchPage() {
  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pt-24 pb-16">
        <div className="eyebrow">Research program</div>
        <h1 className="serif text-5xl md:text-6xl text-ivory leading-tight mt-5 max-w-3xl">
          How do Vision Transformers actually represent space?
        </h1>
        <p className="mt-8 max-w-2xl text-ivory/70 leading-relaxed">
          Our current program focuses on understanding how Vision Transformers
          represent spatial and positional information internally, with a
          particular focus on the differences between Absolute Positional
          Embeddings (APE) and Rotary Positional Embeddings (RoPE).
        </p>
      </section>

      {/* Overview strip */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {directions.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              className="card p-5 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] tracking-wider3 text-dim">
                  {d.number}
                </span>
                <span className="text-[10px] tracking-wider2 uppercase text-accent/80">
                  {d.status.split(" · ")[0]}
                </span>
              </div>
              <div className="mt-4 text-ivory group-hover:text-cream serif text-xl leading-snug">
                {d.title}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Sections */}
      <div className="mx-auto max-w-6xl px-6 lg:px-10 pb-24 space-y-24">
        {directions.map((d) => (
          <article
            key={d.id}
            id={d.id}
            className="scroll-mt-24 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10 md:gap-16"
          >
            <div>
              <div className="text-[11px] tracking-wider3 text-dim">
                Direction {d.number}
              </div>
              <div className="mt-3">
                <span className="chip">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {d.status}
                </span>
              </div>
              <div className="mt-8 hidden md:block">
                <div className="hairline w-24" />
              </div>
            </div>

            <div className="prose-nrdl max-w-3xl">
              <h2 className="serif text-3xl md:text-4xl text-ivory !mt-0">
                {d.title}
              </h2>
              <p className="text-ivory/85 text-lg leading-relaxed">{d.lede}</p>
              {d.body?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {d.bullets && (
                <>
                  <h3>Potential directions</h3>
                  <ul>
                    {d.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Broader goal */}
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-32">
        <div className="card p-8 md:p-12">
          <div className="eyebrow">Broader goal</div>
          <p className="serif text-2xl md:text-3xl text-ivory mt-4 leading-snug max-w-3xl">
            Move from observing representation differences, to identifying
            their mechanisms, to establishing causality, to explaining
            downstream consequences.
          </p>
          <p className="mt-6 text-muted max-w-2xl leading-relaxed">
            Positional representations in ViTs are our initial case study. The
            broader research program is concerned with understanding the
            dynamics and structure of neural representations more generally.
          </p>
          <div className="mt-8">
            <Link
              href="/updates"
              className="text-[12px] tracking-wider2 uppercase text-ivory link-underline"
            >
              Follow research updates →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
