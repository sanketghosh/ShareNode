// packages
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FolderOpenIcon, Loader2Icon, PenIcon } from "lucide-react";

// local modules
import { cn } from "@/lib/utils";
import type { BlogPostType } from "@/types";
import { listDraftsAction } from "@/pages/drafts/actions/draft.action";

// components
import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BlogCard } from "@/components/shared/blog-card";

export default function Drafts() {
  const {
    data: draft_posts = [],
    isLoading,
    isError,
    error,
  } = useQuery<BlogPostType[]>({
    queryKey: ["list-draft-posts"],
    queryFn: listDraftsAction,
    staleTime: 1000,
    retry: 1,
  });

  // console.log(draft_posts);

  return (
    <div>
      {draft_posts.length < 1 && (
        <div className="bg-card flex flex-col items-center justify-center space-y-2.5 rounded-xl px-5 py-12">
          <FolderOpenIcon size={40} />
          <Label className="text-xl font-semibold">Draft Is Empty</Label>
          <p className="text-muted-foreground text-sm font-medium">
            Write a new blog and save to draft if you want.
          </p>
          <Link
            to={"/write-blog"}
            className={cn(
              buttonVariants({
                variant: "outline",
              }),
            )}
          >
            <PenIcon />
            Write A New Blog
          </Link>
        </div>
      )}
      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : isError ? (
        <p className="text-destructive text-lg font-medium">{error.message}</p>
      ) : (
        <div className="space-y-4">
          {draft_posts.map((d) => (
            <BlogCard key={d.id} isDraftPostCard={true} {...d} />
          ))}
        </div>
      )}
    </div>
  );
}
