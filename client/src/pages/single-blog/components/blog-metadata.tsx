import { Badge } from "@/components/ui/badge";
import type { TagItemType } from "@/types";
import { AsteriskIcon, DotIcon, TagIcon, User2Icon } from "lucide-react";

type BlogMetadataProps = {
  authorName: string;
  readingTime: number;
  categoryName: string;
  tagNames: TagItemType[];
  createdAt: Date;
};

export function BlogMetadata({
  authorName,
  categoryName,
  createdAt,
  readingTime,
  tagNames,
}: BlogMetadataProps) {
  return (
    <div className="bg-card space-y-2 rounded-md border px-4 py-4">
      <p className="flex gap-1 font-medium">
        <User2Icon size={20} />
        {authorName}
      </p>
      <div className="flex items-center text-sm font-medium">
        <p>
          <span>{readingTime}</span> {readingTime! > 1 ? "mins" : "min"} read
        </p>
        <DotIcon />
        <p>
          Posted On{" "}
          {new Date(createdAt!).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge>
          <AsteriskIcon />
          {categoryName}
        </Badge>
        <div className="space-x-2">
          {tagNames?.map((tag) => (
            <Badge variant="secondary" key={tag.id}>
              <TagIcon />
              {tag.name}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
