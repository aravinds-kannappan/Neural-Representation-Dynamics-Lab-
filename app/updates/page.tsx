import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Updates",
  description:
    "Research updates, notes, and blog posts from the Neural Representation Dynamics Lab.",
};

function formatDate(d: string) {
  if (!d) return "";
  try {
    return new Date(d).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return d;
  }
}

export default function UpdatesPage() {
  const posts = getAllPosts();
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 lg:px-10 pt-24 pb-14">
        <div className="eyebrow">Updates</div>
        <h1 className="serif text-5xl md:text-6xl text-ivory leading-tight mt-5 max-w-3xl">
          Research notes, lab news, and blog posts.
        </h1>
        <p className="mt-8 max-w-2xl text-ivory/70 leading-relaxed">
          Short and long form writing from the lab. Expect experimental notes,
          research summaries, and occasional deep dives into the mechanisms
          behind positional representations.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 lg:px-10 pb-32">
        {posts.length === 0 ? (
          <div className="card p-10 text-muted">No posts yet.</div>
        ) : (
          <ul className="divide-y divide-line/60 border-t border-line/60">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/updates/${p.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-6 py-8 items-start"
                >
                  <div className="text-[11px] tracking-wider2 uppercase text-dim md:pt-1">
                    {formatDate(p.date)}
                  </div>
                  <div>
                    <div className="serif text-2xl md:text-3xl text-ivory group-hover:text-cream transition-colors">
                      {p.title}
                    </div>
                    {p.summary && (
                      <p className="mt-3 text-muted leading-relaxed max-w-2xl">
                        {p.summary}
                      </p>
                    )}
                    {p.tags && p.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="hidden md:flex items-center justify-end pt-2 text-dim group-hover:text-ivory transition-colors">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M5 12h14M13 5l7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
