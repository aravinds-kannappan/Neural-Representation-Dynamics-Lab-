import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.summary ?? post.title,
  };
}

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

export default async function PostPage({ params }: Params) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  return (
    <article className="mx-auto max-w-3xl px-6 lg:px-10 pt-24 pb-32">
      <div className="mb-8">
        <Link
          href="/updates"
          className="text-[11px] tracking-wider2 uppercase text-muted hover:text-ivory"
        >
          ← All updates
        </Link>
      </div>
      <div className="eyebrow">
        {formatDate(post.date)}
        {post.author ? ` · ${post.author}` : ""}
      </div>
      <h1 className="serif text-4xl md:text-5xl text-ivory leading-tight mt-4">
        {post.title}
      </h1>
      {post.summary && (
        <p className="mt-6 text-ivory/70 text-lg leading-relaxed">
          {post.summary}
        </p>
      )}
      {post.tags && post.tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      )}
      <div className="hairline my-10" />
      <div
        className="prose-nrdl"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
