// packages
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import {
  CategorySchema,
  type CategorySchemaType,
} from "@/pages/categories/schemas/category.schema";
import { createCategoryAction } from "@/pages/categories/actions/category.action";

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CreateNewCategoryDialog() {
  const queryClient = useQueryClient();

  const form = useForm<CategorySchemaType>({
    resolver: zodResolver(CategorySchema),
    defaultValues: {
      name: "",
    },
  });

  const mutation = useMutation({
    mutationFn: createCategoryAction,
    onSuccess: () => {
      toast.success("Category has been created.");
      queryClient.invalidateQueries({
        queryKey: ["fetch-categories"],
      });
      form.reset();
    },
    onError: () => {
      toast.error("Something went wrong! Cannot delete it.");
    },
  });

  function createCategoryHandler(data: CategorySchemaType) {
    mutation.mutate(data);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon />
          Create New Category
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Category</DialogTitle>
          <DialogDescription>
            Add a new category by simply putting a new category name and create.
          </DialogDescription>
        </DialogHeader>
        <div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(createCategoryHandler)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Technology"
                        type="text"
                        //   disabled={mutation.isPending}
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
                  "Create Category"
                )}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
