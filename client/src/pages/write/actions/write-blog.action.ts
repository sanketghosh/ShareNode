// local modules
import { AxiosAPI } from "@/lib/axios-api";
import type { MutatePostPayload } from "@/types";

export const writePostAction = async (data: MutatePostPayload) => {
  const res = await AxiosAPI.post("/api/v1/posts", data);
  return res.data;
  //   console.log(data);
};
