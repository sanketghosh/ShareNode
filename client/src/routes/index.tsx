// packages
import { createBrowserRouter } from "react-router-dom";

// components
import {
  Auth,
  Categories,
  Drafts,
  Edit,
  Home,
  Profile,
  SingleBlog,
  Tags,
  Write,
} from "@/pages";
import { MainLayout } from "@/layouts";
import { PublicRoute } from "@/routes/public-route";
import { ProtectedRoute } from "@/routes/protected-routes";

export const routes = createBrowserRouter([
  {
    path: "/auth",
    element: (
      <PublicRoute>
        <Auth />
      </PublicRoute>
    ),
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "/tags",
        element: <Tags />,
      },
      {
        path: "/drafts",
        element: <Drafts />,
      },
      {
        path: "/write-blog",
        element: <Write />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/blog/:id",
        element: <SingleBlog />,
      },
      {
        path: "/edit/:id",
        element: <Edit />,
      },
    ],
  },
]);
