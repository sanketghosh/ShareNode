// packages
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Loader2Icon, SendIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";

// components
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";

// local packages
import { cn } from "@/lib/utils";
import {
  RegisterSchema,
  type RegisterSchemaType,
} from "@/pages/auth/schemas/auth.schema";
import { useAuthStore } from "@/store/use-auth-store";
import { registerAction } from "@/pages/auth/actions/auth.action";

export function RegisterForm() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const form = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationKey: ["register"],
    mutationFn: registerAction,
    onSuccess: (data) => {
      // localStorage.setItem("jwt_token", data.token);
      login(data.token);
      toast.success("User have been registered successfully.");
      form.reset();
      navigate("/", { replace: true });
    },
    onError: () => {
      toast.error("Something went wrong! Cannot register.");
    },
  });

  function registerFormHandler(data: RegisterSchemaType) {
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
        <CardTitle>Hello! Start your blogging journey.</CardTitle>
        <CardDescription>
          Enter your details and create your account, if you already have one
          just login.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(registerFormHandler)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Jonathan Doe"
                      type="text"
                      disabled={mutation.isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/*   <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="johndoe"
                      type="text"
                      //   disabled={mutation.isPending}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            /> */}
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
            <Button className="w-full">
              {mutation.isPending ? (
                <Loader2Icon className="animate-spin" />
              ) : (
                "Register"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      {/*  <CardFooter className="flex items-center justify-center">
     
      </CardFooter> */}
    </Card>
  );
}
