import { AxiosAPI } from "@/lib/axios-api";
import type { BlogPostType } from "@/types";

export const getSinglePostAction = async (id: string) => {
  const res = await AxiosAPI.get(`/api/v1/posts/${id}`);
  return res.data;
};
