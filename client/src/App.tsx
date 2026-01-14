// packages
import { RouterProvider } from "react-router-dom";

// local modules
import { routes } from "@/routes";
import { useAuthStore } from "@/store/use-auth-store";

export default function App() {
  /*  const initializeAuth = useAuthStore((s) => s.initializeAuth);

  useEffect(() => {
    initializeAuth();
  }, []); */
  useAuthStore.getState().initializeAuth();

  return <RouterProvider router={routes} />;
}
