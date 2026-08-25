import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDir = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  author?: string;
  summary?: string;
  tags?: string[];
};

export type Post = PostMeta & { html: string };

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
}

export function getAllPosts(): PostMeta[] {
  const slugs = getPostSlugs();
  const posts = slugs.map((filename) => {
    const slug = filename.replace(/\.(md|mdx)$/, "");
    const fullPath = path.join(postsDir, filename);
    const file = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(file);
    return {
      slug,
      title: (data.title as string) ?? slug,
      date: (data.date as string) ?? "",
      author: data.author as string | undefined,
      summary: data.summary as string | undefined,
      tags: (data.tags as string[]) ?? [],
    };
  });
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string): Promise<Post | null> {
  const candidates = [
    path.join(postsDir, `${slug}.md`),
    path.join(postsDir, `${slug}.mdx`),
  ];
  const fullPath = candidates.find((p) => fs.existsSync(p));
  if (!fullPath) return null;
  const file = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(file);
  const processed = await remark().use(html).process(content);
  return {
    slug,
    title: (data.title as string) ?? slug,
    date: (data.date as string) ?? "",
    author: data.author as string | undefined,
    summary: data.summary as string | undefined,
    tags: (data.tags as string[]) ?? [],
    html: processed.toString(),
  };
}
