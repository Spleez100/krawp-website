import type { BlogPost } from "@/lib/blog";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogCard({ post }: { post: Omit<BlogPost, "content"> }) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-[1.75rem] bg-card p-6 shadow-soft transition-shadow hover:shadow-lift sm:p-7"
    >
      <span className="text-[0.65rem] tracking-[0.14em] text-lime uppercase">{post.category}</span>
      <h3 className="mt-3 text-lg text-forest transition-colors group-hover:text-leaf">
        {post.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {post.description}
      </p>
      <div className="mt-auto flex items-center gap-3 pt-5 text-[0.7rem] text-muted-foreground">
        <span>{formatDate(post.date)}</span>
        <span className="h-1 w-1 rounded-full bg-border" />
        <span>{post.readingTime}</span>
      </div>
    </a>
  );
}
