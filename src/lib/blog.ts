import { createServerFn } from "@tanstack/react-start";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  description: string;
  author: string;
  image: string;
  content: string;
  readingTime: string;
}

export const getAllPostsFn = createServerFn({ method: "GET" }).handler(async () => {
  const { default: matter } = await import("gray-matter");
  const { remark } = await import("remark");
  const { default: remarkHtml } = await import("remark-html");
  const readingTime = (await import("reading-time")).default;

  const mdxModules = import.meta.glob("/content/blog/*.mdx", {
    query: "?raw",
    import: "default",
  }) as Record<string, () => Promise<string>>;

  const slugs = Object.keys(mdxModules).map((key) => {
    const parts = key.split("/");
    return (parts[parts.length - 1] ?? "").replace(/\.mdx$/, "");
  });

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const loader = mdxModules[`/content/blog/${slug}.mdx`];
      if (!loader) return null;
      const raw = await loader();
      const { data, content } = matter(raw);
      const stats = readingTime(content);
      const processed = await remark().use(remarkHtml).process(content);
      return {
        slug,
        title: data["title"] as string,
        date: data["date"] as string,
        category: data["category"] as string,
        description: data["description"] as string,
        author: (data["author"] as string) || "Krawp",
        image: (data["image"] as string) || "/blog/cover-crops.jpg",
        content: processed.toString(),
        readingTime: stats.text.replace("min read", "min"),
      } satisfies BlogPost;
    })
  );

  return posts
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(({ content: _omit, ...rest }) => rest);
});

export const getPostFn = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const { default: matter } = await import("gray-matter");
    const { remark } = await import("remark");
    const { default: remarkHtml } = await import("remark-html");
    const readingTime = (await import("reading-time")).default;

    const mdxModules = import.meta.glob("/content/blog/*.mdx", {
      query: "?raw",
      import: "default",
    }) as Record<string, () => Promise<string>>;

    const loader = mdxModules[`/content/blog/${slug}.mdx`];
    if (!loader) return null;

    const raw = await loader();
    const { data, content } = matter(raw);
    const stats = readingTime(content);
    const processed = await remark().use(remarkHtml).process(content);

    return {
      slug,
      title: data["title"] as string,
      date: data["date"] as string,
      category: data["category"] as string,
      description: data["description"] as string,
      author: (data["author"] as string) || "Krawp",
      image: (data["image"] as string) || "/blog/cover-crops.jpg",
      content: processed.toString(),
      readingTime: stats.text.replace("min read", "min"),
    } satisfies BlogPost;
  });
