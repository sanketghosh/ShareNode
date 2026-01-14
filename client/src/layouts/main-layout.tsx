import { Header } from "@/components/shared/header";
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <main>
      <Header />
      <div className="w-full">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
