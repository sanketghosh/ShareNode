// packages
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { Loader2Icon, SendIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

// local modules
import { cn } from "@/lib/utils";
import {
  LoginSchema,
  type LoginSchemaType,
} from "@/pages/auth/schemas/auth.schema";
import { useAuthStore } from "@/store/use-auth-store";
import { loginAction } from "@/pages/auth/actions/auth.action";

// components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";

import { useNavigate } from "react-router-dom";

export function LoginForm() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationKey: ["login"],
    mutationFn: loginAction,
    onSuccess: (data) => {
      // console.log("@@FROM MUTATION: ", data.token);
      login(data.token);
      toast.success("User has been logged in.");
      form.reset();

      navigate("/", { replace: true });
    },
    onError: () => {
      toast.error("Something went wrong! Cannot login.");
    },
  });

  function loginFormHandler(data: LoginSchemaType) {
    mutation.mutate(data);
  }

  return (
    <Card>
      <CardHeader>
        <Link
          to={"/"}
          className={cn(
            buttonVariants({
              size: "sm",
              variant: "secondary",
            }),
            "w-fit",
          )}
        >
          <SendIcon />
          ShareNode
        </Link>
        <CardTitle>Welcome back! Restart your journey.</CardTitle>
        <CardDescription>
          Enter your credentials and login, if you don't have an account
          register.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(loginFormHandler)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="johndoe@mail.com"
                      type="email"
                      disabled={mutation.isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="C5AjJHe9FQvLlg"
                      type="password"
                      disabled={mutation.isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full" disabled={mutation.isPending}>
              {mutation.isPending ? (
                <Loader2Icon className="animate-spin" />
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      {/* <CardFooter className="flex items-center justify-center">
        <Button variant="secondary" size="sm" type="button">
          <MousePointerClickIcon size={19} />
          sharenode
        </Button>
      </CardFooter> */}
    </Card>
  );
}
