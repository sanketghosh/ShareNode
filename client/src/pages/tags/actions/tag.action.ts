// local modules
import { AxiosAPI } from "@/lib/axios-api";
import type { TagSchemaType } from "@/pages/tags/schemas/tags.schema";

export const createTagAction = async (data: TagSchemaType) => {
  const res = await AxiosAPI.post("/api/v1/tags", data);
  return res.data;
};

export const getTagsAction = async () => {
  const res = await AxiosAPI.get("/api/v1/tags");
  return res.data;
};

export const deleteTagAction = async (id: string) => {
  const res = await AxiosAPI.delete(`/api/v1/tags/${id}`);
  return res.data;
};
