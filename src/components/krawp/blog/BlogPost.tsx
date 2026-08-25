import type { BlogPost } from "@/lib/blog";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogPost({ post }: { post: BlogPost }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <a
        href="/blog"
        className="text-[0.75rem] text-muted-foreground transition-colors hover:text-forest"
      >
        ← Back to Blog
      </a>

      <div className="mt-8">
        <span className="text-[0.65rem] tracking-[0.14em] text-lime uppercase">{post.category}</span>
        <h1 className="display mt-4 text-[1.8rem] text-forest sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <div className="mt-5 flex items-center gap-3 text-[0.75rem] text-muted-foreground">
          <span>{post.author}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>{formatDate(post.date)}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>{post.readingTime}</span>
        </div>
      </div>

      <img
        src={post.image}
        alt={post.title}
        width={1200}
        height={675}
        className="mt-8 aspect-[1200/675] w-full rounded-[1.75rem] object-cover"
      />

      <div className="prose-krawp mt-10" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
