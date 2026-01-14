import type { BlogPostType } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { getSinglePostAction } from "./actions/single-blog.action";

export const singlePostQuery = (id: string) => {
  const {
    data: single_post_data,
    isError,
    error,
    isPending,
  } = useQuery<BlogPostType>({
    queryKey: ["get-single-post"],
    queryFn: () => getSinglePostAction(id),
    staleTime: 1000,
    retry: 1,
  });

  return {
    single_post_data,
    isError,
    error,
    isPending,
  };
};
