// components
import { LoginForm } from "@/pages/auth/components/login-form";
import { RegisterForm } from "@/pages/auth/components/register-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AuthTab() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 px-4">
      <Tabs defaultValue="login">
        <TabsList>
          <TabsTrigger value="login" className="cursor-pointer">
            Login
          </TabsTrigger>
          <TabsTrigger value="register" className="cursor-pointer">
            Register
          </TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <LoginForm />
        </TabsContent>
        <TabsContent value="register">
          <RegisterForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
