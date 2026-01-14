// local modules
import { AxiosAPI } from "@/lib/axios-api";
import type { CategorySchemaType } from "@/pages/categories/schemas/category.schema";

export const getCategoriesAction = async () => {
  const res = await AxiosAPI.get("/api/v1/categories");
  return res.data;
};

export const createCategoryAction = async (data: CategorySchemaType) => {
  const res = await AxiosAPI.post("/api/v1/categories", data);
  return res.data;
};

export const deleteCategoryAction = async (id: string) => {
  const res = await AxiosAPI.delete(`/api/v1/categories/${id}`);
  return res.data;
};
