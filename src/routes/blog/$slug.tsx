import { createFileRoute, notFound } from "@tanstack/react-router";
import type { BlogPost } from "@/lib/blog";
import { getPostFn } from "@/lib/blog";
import { BlogPost as BlogPostComponent } from "@/components/krawp/blog/BlogPost";

export const Route = createFileRoute("/blog/$slug")({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  head: ({ loaderData }: any) => {
    const post = loaderData?.post as BlogPost | undefined;
    if (!post) return {};
    return {
      meta: [
        { title: `${post.title} — Krawp Blog` },
        { name: "description", content: post.description },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: `${post.title} — Krawp Blog` },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://krawp.com/blog/${post.slug}` },
        { property: "og:image", content: "https://krawp.com/thumbnail.png" },
        { property: "article:published_time", content: post.date },
        { property: "article:author", content: post.author },
        { property: "article:section", content: post.category },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: `${post.title} — Krawp Blog` },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: "https://krawp.com/thumbnail.png" },
      ],
      links: [{ rel: "canonical", href: `https://krawp.com/blog/${post.slug}` }],
    };
  },
  loader: async ({ params }) => {
    const post = await getPostFn({ data: params.slug });
    if (!post) throw notFound();
    return { post };
  },
  component: BlogSlug,
});

function BlogSlug() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  return <BlogPostComponent post={post} />;
}
