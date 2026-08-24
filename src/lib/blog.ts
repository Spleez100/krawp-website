import fs from "node:fs";
import path from "node:path";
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

const postsDir = path.join(process.cwd(), "content/blog");

export function getAllPosts(): Omit<BlogPost, "content">[] {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(postsDir, file), "utf-8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);

    return {
      slug,
      title: data["title"] as string,
      date: data["date"] as string,
      category: data["category"] as string,
      description: data["description"] as string,
      author: (data["author"] as string) || "Krawp",
      readingTime: stats.text.replace("min read", "min"),
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  const filePath = path.join(postsDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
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
