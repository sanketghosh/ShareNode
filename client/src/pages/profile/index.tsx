// packages
import { LogOutIcon } from "lucide-react";

// local modules
import { useAuthStore } from "@/store/use-auth-store";

// components
import { Button } from "@/components/ui/button";

export default function Profile() {
  const { user } = useAuthStore();
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="space-y-2">
      <div>
        <h1 className="text-xl font-semibold">{user?.email}</h1>
      </div>
      <Button variant="destructive" onClick={logout}>
        <LogOutIcon />
        LogOut Yourself
      </Button>
    </div>
  );
}
