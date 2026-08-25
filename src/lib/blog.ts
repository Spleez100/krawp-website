import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import readingTime from "reading-time";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
  author: string;
  content: string;
  readingTime: string;
}

// Vite glob imports MDX files at build time — no node:fs needed
const mdxModules = import.meta.glob("/content/blog/*.mdx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

async function loadPost(slug: string): Promise<BlogPost | null> {
  const key = `/content/blog/${slug}.mdx`;
  const loader = mdxModules[key];
  if (!loader) return null;

  const raw = await loader();
  const { data, content } = matter(raw);
  const stats = readingTime(content);
  const processed = await remark().use(html).process(content);

  return {
    slug,
    title: data["title"] as string,
    date: data["date"] as string,
    category: data["category"] as string,
    description: data["description"] as string,
    author: (data["author"] as string) || "Krawp",
    content: processed.toString(),
    readingTime: stats.text.replace("min read", "min"),
  };
}

export async function getAllPosts(): Promise<Omit<BlogPost, "content">[]> {
  const slugs = Object.keys(mdxModules).map((key) => {
    const parts = key.split("/");
    return (parts[parts.length - 1] ?? "").replace(/\.mdx$/, "");
  });

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const post = await loadPost(slug);
      if (!post) return null;
      const { content: _, ...rest } = post;
      return rest;
    })
  );

  return posts
    .filter((p): p is Omit<BlogPost, "content"> => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  return loadPost(slug);
}
