import { AxiosAPI } from "@/lib/axios-api";
import type { MutatePostPayload } from "@/types";

type Props = {
  data: MutatePostPayload;
  id: string;
};

export const editPostAction = async ({ id, data }: Props) => {
  const res = await AxiosAPI.put(`/api/v1/posts/${id}`, {
    id,
    ...data,
  });
  return res.data;
};
