// packages
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FilterIcon, FunnelXIcon, Loader2Icon } from "lucide-react";

// components
import { Button } from "@/components/ui/button";
import { BlogCard } from "@/components/shared/blog-card";
import { FilterContainer } from "@/pages/home/components/filter-container";

// local modules
import type { BlogPostType } from "@/types";
import { getPostsAction } from "@/pages/home/actions/post.action";

export default function Home() {
  const [tagToSearchId, setTagToSearchId] = useState<string>();
  const [categoryToSearchId, setCategoryToSearchId] = useState<string>();
  const [toggleSearchFilter, setToggleSearchFilter] = useState<boolean>(false);

  function handleToggleSearchFilter() {
    setToggleSearchFilter(!toggleSearchFilter);
  }

  const {
    data: blog_data = [],
    isLoading,
    error,
    isError,
  } = useQuery<BlogPostType[]>({
    queryKey: ["list-posts", { categoryToSearchId, tagToSearchId }],
    queryFn: () =>
      getPostsAction({
        categoryId: categoryToSearchId!,
        tagId: tagToSearchId!,
      }),
    // enabled: !!categoryToSearchId || !!tagToSearchId,
  });

  console.log(blog_data);

  return (
    <div className="flex gap-5">
      <aside className="bg-card sticky top-20 hidden h-fit max-h-[70vh] flex-1 space-y-6 overflow-scroll rounded-xl border p-4 lg:block">
        <FilterContainer
          setCategoryToSearchId={setCategoryToSearchId}
          setTagToSearchId={setTagToSearchId}
          categoryToSearchId={categoryToSearchId}
          tagToSearchId={tagToSearchId}
        />
      </aside>
      <div className="flex-2 space-y-8">
        {/* <div className="flex w-full items-center gap-2 md:w-xl lg:w-full">
          <Button
            size="icon"
            variant={toggleSearchFilter ? "destructive" : "secondary"}
            className="flex lg:hidden"
            onClick={handleToggleSearchFilter}
          >
            {toggleSearchFilter ? <FunnelXIcon /> : <FilterIcon />}
          </Button>
          <Input type="text" placeholder="Enter your search..." />
          <Button type="submit" size="icon">
            <SearchIcon />
          </Button>
        </div> */}

        <Button
          variant={toggleSearchFilter ? "destructive" : "default"}
          className="flex lg:hidden"
          type="button"
          onClick={handleToggleSearchFilter}
        >
          {toggleSearchFilter ? (
            <>
              Close Filter <FunnelXIcon />
            </>
          ) : (
            <>
              Search Using Filter
              <FilterIcon />
            </>
          )}
        </Button>

        {toggleSearchFilter && (
          <div className="border-border bg-card relative space-y-4 rounded-xl border p-4 lg:hidden">
            <FilterContainer
              setCategoryToSearchId={setCategoryToSearchId}
              setTagToSearchId={setTagToSearchId}
              categoryToSearchId={categoryToSearchId}
              tagToSearchId={tagToSearchId}
            />
          </div>
        )}

        {isLoading ? (
          <Loader2Icon className="animate-spin" />
        ) : isError ? (
          <p className="text-destructive font-medium"> {error.message}</p>
        ) : (
          <div className="space-y-4 pb-10">
            {blog_data.map((d: BlogPostType) => (
              <BlogCard
                key={d.id}
                createdAt={d.createdAt}
                updatedAt={d.updatedAt}
                author={d.author}
                category={d.category}
                content={d.content}
                id={d.id}
                postStatus={d.postStatus}
                readingTime={d.readingTime}
                tags={d.tags}
                title={d.title}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
