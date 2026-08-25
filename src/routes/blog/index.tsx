import { createFileRoute } from "@tanstack/react-router";
import { getAllPostsFn } from "@/lib/blog";
import { BlogCard } from "@/components/krawp/blog/BlogCard";
import { Reveal } from "@/components/krawp/Reveal";

const title = "Blog — Krawp | Agricultural Technology Insights";
const description =
  "Insights on agricultural technology, farming innovation, and the future of agriculture in Africa from the Krawp team.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://krawp.com/blog" },
      { property: "og:image", content: "https://krawp.com/thumbnail.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://krawp.com/thumbnail.png" },
    ],
    links: [{ rel: "canonical", href: "https://krawp.com/blog" }],
  }),
  loader: async () => {
    const posts = await getAllPostsFn();
    return { posts };
  },
  component: BlogIndex,
});

function BlogIndex() {
  const { posts } = Route.useLoaderData();

  return (
    <main className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <a
            href="/"
            className="text-[0.75rem] text-muted-foreground transition-colors hover:text-forest"
          >
            ← Home
          </a>
          <h1 className="display mt-6 text-[2rem] text-forest sm:text-5xl">
            Blog<span className="editorial">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Thoughts on agricultural technology, farming innovation, and building tools for farmers.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 80}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>

        {posts.length === 0 && (
          <Reveal>
            <p className="mt-12 text-center text-sm text-muted-foreground">
              No posts yet. Check back soon.
            </p>
          </Reveal>
        )}
      </div>
    </main>
  );
}
