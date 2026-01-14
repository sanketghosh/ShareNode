import { AxiosAPI } from "@/lib/axios-api";
import type {
  LoginSchemaType,
  RegisterSchemaType,
} from "@/pages/auth/schemas/auth.schema";

export const registerAction = async (data: RegisterSchemaType) => {
  const res = await AxiosAPI.post("/api/v1/auth/register", data);
  console.log(res.data);
  return res.data;
};

export const loginAction = async (data: LoginSchemaType) => {
  const res = await AxiosAPI.post("api/v1/auth/login", data);
  console.log(res.data);
  return res.data;
};
