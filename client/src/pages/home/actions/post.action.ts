import { AxiosAPI } from "@/lib/axios-api";

type QueryPropsType = {
  categoryId: string;
  tagId: string;
};

export const getPostsAction = async ({ categoryId, tagId }: QueryPropsType) => {
  const res = await AxiosAPI.get("/api/v1/posts", {
    params: { categoryId, tagId },
  });
  return res.data;
};
