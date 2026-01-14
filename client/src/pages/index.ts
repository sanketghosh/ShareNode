import { lazy } from "react";

import { Auth } from "@/pages/auth";

const Tags = lazy(() => import("./tags"));
const Home = lazy(() => import("./home"));
const Write = lazy(() => import("./write"));
const Drafts = lazy(() => import("./drafts"));
const Profile = lazy(() => import("./profile"));
const Categories = lazy(() => import("./categories"));
const SingleBlog = lazy(() => import("./single-blog"));
const Edit = lazy(() => import("./edit"));

export {
  Auth,
  Home,
  Profile,
  Categories,
  Tags,
  Drafts,
  Write,
  SingleBlog,
  Edit,
};
