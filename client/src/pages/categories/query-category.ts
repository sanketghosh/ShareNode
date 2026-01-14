// packages
import { useQuery } from "@tanstack/react-query";

// local modules
import type { CategoryItemType } from "@/types";
import { getCategoriesAction } from "@/pages/categories/actions/category.action";

export const queryCategory = () => {
  const {
    data: total_categories = [],
    isError,
    isLoading,
    error,
  } = useQuery<CategoryItemType[]>({
    queryKey: ["fetch-categories"],
    queryFn: getCategoriesAction,
    staleTime: 1000,
    retry: 1,
  });

  return { total_categories, isError, isLoading, error };
};
