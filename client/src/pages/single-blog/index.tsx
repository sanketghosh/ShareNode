// packages
import { PenIcon, Trash2Icon } from "lucide-react";
import { Link, useParams } from "react-router-dom";

// local modules
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/use-auth-store";
import { singlePostQuery } from "@/pages/single-blog/single-post-query";

// components
import { Separator } from "@/components/ui/separator";
import { Button, buttonVariants } from "@/components/ui/button";
import { BlogMetadata } from "@/pages/single-blog/components/blog-metadata";
import { DeletePostButton } from "@/components/shared/delete-post-button";

export default function SingleBlog() {
  const { id } = useParams<{ id: string }>();
  const { user: loggedInUser } = useAuthStore();

  const { single_post_data } = singlePostQuery(id!);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{single_post_data?.title}</h1>
        <BlogMetadata
          authorName={single_post_data?.author.name!}
          categoryName={single_post_data?.category.name!}
          readingTime={single_post_data?.readingTime!}
          createdAt={single_post_data?.createdAt!}
          tagNames={single_post_data?.tags!}
        />
      </div>
      {/* <Separator /> */}
      <article
        className="prose prose-neutral dark:prose-invert prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:my-2 prose-h1:my-2 prose-h2:my-2 prose-blockquote:my-2 prose-li:my-2 mt-10 max-w-none"
        dangerouslySetInnerHTML={{ __html: single_post_data?.content! }}
      />
      <Separator />
      {loggedInUser?.email === single_post_data?.author.email && (
        <div className="mt-10 space-x-2">
          <DeletePostButton id={single_post_data?.id!} />
          <Link
            to={`/edit/${single_post_data?.id}`}
            className={cn(
              buttonVariants({
                variant: "secondary",
              }),
            )}
          >
            <PenIcon />
            Edit Post
          </Link>
        </div>
      )}
    </div>
  );
}
