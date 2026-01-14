// packages
import { useQuery } from "@tanstack/react-query";

// local modules
import type { TagItemType } from "@/types";
import { getTagsAction } from "@/pages/tags/actions/tag.action";

export const queryTags = () => {
  const {
    data: total_tags = [],
    isError,
    isLoading,
    error,
  } = useQuery<TagItemType[]>({
    queryKey: ["fetch-tags"],
    queryFn: getTagsAction,
    staleTime: 1000,
    retry: 1,
  });

  return { total_tags, isError, isLoading, error };
};
