import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Neural Representation Dynamics Lab, or explore ways to join.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pt-24 pb-16">
        <div className="eyebrow">Contact</div>
        <h1 className="serif text-5xl md:text-6xl text-ivory leading-tight mt-5 max-w-3xl">
          Reach the lab.
        </h1>
        <p className="mt-8 max-w-2xl text-ivory/70 leading-relaxed">
          If you are a student, researcher, or engineer interested in
          mechanistic interpretability and representation geometry, we are
          happy to hear from you.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card p-8">
            <div className="eyebrow">Collaborations</div>
            <div className="serif text-2xl text-ivory mt-3">
              Work with the lab
            </div>
            <p className="mt-3 text-muted leading-relaxed">
              We are open to collaborators who want to bring their own
              questions inside the lab's research program. Reach out with a
              short note about your background and what you would like to
              explore.
            </p>
            <a
              href="mailto:nrdl.research@proton.me"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ivory text-ink text-[11px] tracking-wider2 uppercase hover:bg-cream transition-colors"
            >
              Email the lab
            </a>
          </div>

          <div className="card p-8">
            <div className="eyebrow">Code</div>
            <div className="serif text-2xl text-ivory mt-3">
              Follow the work
            </div>
            <p className="mt-3 text-muted leading-relaxed">
              Notebooks, artifacts, and experiment code live on GitHub.
              Research updates are posted to the Updates section of this site.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://github.com/aravinds-kannappan/Neural-Representation-Dynamics-Lab-"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-ivory/25 text-ivory text-[11px] tracking-wider2 uppercase hover:border-ivory/60 transition-colors"
              >
                GitHub
              </a>
              <a
                href="/updates"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-ivory/25 text-ivory text-[11px] tracking-wider2 uppercase hover:border-ivory/60 transition-colors"
              >
                Read updates
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
