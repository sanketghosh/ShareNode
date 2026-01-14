// components
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

// packages
import { Link } from "react-router-dom";
import { AsteriskIcon, DotIcon, PenBoxIcon, TagIcon } from "lucide-react";

// local modules
import { cn } from "@/lib/utils";
import type { BlogPostType } from "@/types";
import { extractTextFromHtml } from "@/utils/extract-text-from-html";

type BlogCardProps = {
  isDraftPostCard?: boolean;
} & BlogPostType;

export function BlogCard({
  title,
  author,
  category,
  id,
  readingTime,
  tags,
  content,
  isDraftPostCard,
  createdAt,
}: BlogCardProps) {
  return (
    <div className="border-border bg-card space-y-4 rounded-xl border p-4">
      <div className="space-y-2">
        <Link
          to={isDraftPostCard ? `/edit/${id}` : `/blog/${id}`}
          className={cn(
            buttonVariants({
              variant: "link",
            }),
            "px-0 text-lg font-bold md:text-xl",
          )}
        >
          {title}
        </Link>
        <p className="text-muted-foreground line-clamp-2 text-sm md:text-base">
          {extractTextFromHtml(content)}
        </p>
        <h3 className="text-muted-foreground text-sm font-semibold">
          @<span>{author.name}</span>
        </h3>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>
            <AsteriskIcon />
            {category.name}
          </Badge>
          {tags.map((d) => (
            <Badge variant="secondary" className="capitalize" key={d.id}>
              <TagIcon />
              {d.name}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-1 text-xs font-medium md:text-sm">
          {/*  <p className="flex items-center gap-1">
          <User2Icon size={15} />
          <span>johndoe</span>
        </p>
        <DotIcon /> */}
          <p>
            <span>{readingTime}</span> {readingTime > 1 ? "mins" : "min"} read
          </p>
          <DotIcon />
          <p>
            {new Date(createdAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
      {isDraftPostCard && (
        <Link
          to={`/edit/${id}`}
          className={cn(
            buttonVariants({
              size: "sm",
              variant: "secondary",
            }),
          )}
        >
          Edit Post
          <PenBoxIcon />
        </Link>
      )}
    </div>
  );
}
