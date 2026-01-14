import type { MutateBlogSchemaType } from "@/pages/write/schemas/write-blog.schema";

export type CategoryItemType = {
  id: string;
  name: string;
  postCount: number;
};

export type TagItemType = {
  id: string;
  name: string;
  postCount: number;
};

export type BlogAuthorType = {
  id: string;
  email: string;
  name: string;
};

export enum PostStatusEnum {
  Published = "Published",
  Draft = "Draft",
}

export type BlogPostType = {
  id: string;
  title: string;
  category: CategoryItemType;
  author: BlogAuthorType;
  content: string;
  tags: TagItemType[];
  postStatus: PostStatusEnum;
  readingTime: number;
  createdAt: Date;
  updatedAt: Date;
};

export type MutatePostPayload = Omit<MutateBlogSchemaType, "postStatus"> & {
  postStatus: PostStatusEnum;
};
