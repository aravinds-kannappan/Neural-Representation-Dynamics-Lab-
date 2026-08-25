import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "People",
  description:
    "Current researchers at the Neural Representation Dynamics Lab.",
};

type Person = {
  name: string;
  handle?: string;
  role: string;
  bio: string;
  link?: { label: string; href: string };
};

const people: Person[] = [
  {
    name: "Mahmoud Mannes",
    handle: "Octacinth",
    role: "Second year undergraduate",
    bio: "Conducting mechanistic interpretability research for nearly a year, with a focus on the internal representations of Vision Transformers.",
  },
  {
    name: "Parva Mehta",
    handle: "Parva",
    role: "Third year undergraduate",
    bio: "Working on mechanistic interpretability of transformer internals, with papers in the NeurIPS Workshop pipeline. Familiar with ViT internals, probing, and ablation style causal work. Also working on a computer vision patent related project and an upcoming paper on distilled ViTs.",
  },
  {
    name: "Jiwon Jeong",
    role: "AI Research Engineer",
    bio: "M.S. in Artificial Intelligence, working mainly on NLP and LLMs. Previous research on LLM reasoning and commonsense QA, more recently on Transformer architecture and internals. Interested in APE vs. RoPE and how positional and spatial representations are formed inside ViTs.",
  },
  {
    name: "Aravind Kannappan",
    handle: "rv_kan0",
    role: "MS, NYU",
    bio: "Recently graduated from NYU with an MS. Previously a Research Fellow at EleutherAI and SPAR working on mechanistic interpretability. Currently collaborating with Mahmoud on the lab's first paper.",
    link: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aravindsankarkannappan/",
    },
  },
];

function Initials({ name }: { name: string }) {
  const parts = name.split(" ").filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`
      : parts[0]?.slice(0, 2) ?? "";
  return (
    <div className="relative w-14 h-14 rounded-full border border-ivory/20 bg-panel2 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-grid-fade opacity-70" />
      <span className="relative serif text-lg text-ivory tracking-wide">
        {initials.toUpperCase()}
      </span>
    </div>
  );
}

export default function PeoplePage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pt-24 pb-14">
        <div className="eyebrow">People</div>
        <h1 className="serif text-5xl md:text-6xl text-ivory leading-tight mt-5 max-w-3xl">
          Current researchers.
        </h1>
        <p className="mt-8 max-w-2xl text-ivory/70 leading-relaxed">
          NRDL is a small, distributed group. Members bring their own
          questions and are encouraged to pursue directions that can grow into
          independent research projects.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {people.map((p) => (
            <div key={p.name} className="card p-6 md:p-7 flex gap-5">
              <div className="shrink-0">
                <Initials name={p.name} />
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
                  <div className="serif text-2xl text-ivory">{p.name}</div>
                  {p.handle && (
                    <div className="text-[11px] tracking-wider2 uppercase text-dim">
                      @{p.handle}
                    </div>
                  )}
                </div>
                <div className="text-[11px] tracking-wider2 uppercase text-accent/80 mt-1">
                  {p.role}
                </div>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {p.bio}
                </p>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-wider2 uppercase text-ivory link-underline"
                  >
                    {p.link.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 17L17 7M9 7h8v8"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-32">
        <div className="card p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="eyebrow">Join</div>
            <div className="serif text-2xl md:text-3xl text-ivory mt-3 max-w-xl">
              We are open to collaborators interested in mechanistic
              interpretability and representation geometry.
            </div>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ivory text-ink text-[12px] tracking-wider2 uppercase hover:bg-cream transition-colors"
          >
            Reach out
          </a>
        </div>
      </section>
    </div>
  );
}
