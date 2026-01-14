import { AxiosAPI } from "@/lib/axios-api";

export const listDraftsAction = async () => {
  const res = await AxiosAPI.get("/api/v1/posts/drafts");
  return res.data;
};
