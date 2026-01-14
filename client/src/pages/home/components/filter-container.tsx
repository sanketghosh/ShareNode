// packages
import { FilterXIcon, Loader2Icon } from "lucide-react";
import { type Dispatch, type SetStateAction } from "react";

// local modules
import { queryCategory } from "@/pages/categories/query-category";
import { queryTags } from "@/pages/tags/query-tags";

// components
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

type FilterContainerProps = {
  setCategoryToSearchId: Dispatch<SetStateAction<string | undefined>>;
  setTagToSearchId: Dispatch<SetStateAction<string | undefined>>;
  tagToSearchId?: string;
  categoryToSearchId?: string;
};

export function FilterContainer({
  setCategoryToSearchId,
  setTagToSearchId,
  categoryToSearchId,
  tagToSearchId,
}: FilterContainerProps) {
  const {
    error: categories_error,
    isError: is_categories_error,
    isLoading: is_category_loading,
    total_categories,
  } = queryCategory();
  const {
    error: tags_error,
    isError: is_tags_error,
    isLoading: is_tags_loading,
    total_tags,
  } = queryTags();

  return (
    <>
      <div className="space-y-4">
        <Label className="text-lg">Categories</Label>
        {is_category_loading ? (
          <Loader2Icon className="animate-spin" />
        ) : is_categories_error ? (
          <p className="text-destructive font-medium">
            {categories_error?.message}
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {total_categories.map((d) => (
              <Badge
                onClick={() => setCategoryToSearchId(d.id)}
                variant={
                  categoryToSearchId === d.id ? "selected_badge" : "default"
                }
                className="cursor-pointer capitalize"
                key={d.name}
              >
                {d.name}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <Separator />

      <div className="space-y-4">
        <Label className="text-lg">Tags</Label>
        {is_tags_loading ? (
          <Loader2Icon className="animate-spin" />
        ) : is_tags_error ? (
          <p className="text-destructive font-medium">{tags_error?.message}</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {total_tags.map((d) => (
              <Badge
                onClick={() => setTagToSearchId(d.id)}
                variant={
                  tagToSearchId === d.id ? "selected_badge" : "secondary"
                }
                className="cursor-pointer capitalize"
                key={d.name}
              >
                {d.name}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {Boolean(categoryToSearchId || tagToSearchId) && (
        <Button
          variant="outline"
          className="mt-4 w-full"
          type="button"
          onClick={() => {
            setCategoryToSearchId(undefined);
            setTagToSearchId(undefined);
          }}
        >
          <FilterXIcon />
          Reset Filter
        </Button>
      )}
    </>
  );
}
