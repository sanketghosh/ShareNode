// packages
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import {
  TagSchema,
  type TagSchemaType,
} from "@/pages/tags/schemas/tags.schema";
import { createTagAction } from "@/pages/tags/actions/tag.action";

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

export function CreateNewTagDialog() {
  const queryClient = useQueryClient();

  const form = useForm<TagSchemaType>({
    resolver: zodResolver(TagSchema),
    defaultValues: {
      name: "",
    },
  });

  const mutation = useMutation({
    mutationFn: createTagAction,
    onSuccess: () => {
      toast.success("Tag has been created.");
      queryClient.invalidateQueries({
        queryKey: ["fetch-tags"],
      });
      form.reset();
    },
    onError: () => {
      toast.error("Something went wrong! Cannot delete it.");
    },
  });

  function createTagHandler(data: TagSchemaType) {
    mutation.mutate(data);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon />
          Create New Tag
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Tag</DialogTitle>
          <DialogDescription>
            Add a new tag by simply putting a new tag name and create.
          </DialogDescription>
        </DialogHeader>
        <div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(createTagHandler)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tag Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Deep Learning"
                        type="text"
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
                  "Create Tag"
                )}
              </Button>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
