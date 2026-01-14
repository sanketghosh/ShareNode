// packages
import { toast } from "sonner";
import { Loader2Icon, Trash2Icon } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import { deleteCategoryAction } from "@/pages/categories/actions/category.action";

// components
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function DeleteCategoryAlert({
  categoryId,
  postCount,
}: {
  categoryId: string;
  postCount: number;
}) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteCategoryAction,
    onSuccess: () => {
      toast.success("Category has been deleted.");
      queryClient.invalidateQueries({
        queryKey: ["fetch-categories"],
      });
    },
    onError: () => {
      toast.error("Failed to delete category.");
    },
  });

  function deleteCategoryHandler(id: string) {
    mutation.mutate(id);
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="icon-sm" disabled={postCount > 0}>
          <Trash2Icon />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this
            category and remove data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={mutation.isPending}
            onClick={() => deleteCategoryHandler(categoryId)}
          >
            {mutation.isPending ? (
              <Loader2Icon className="animate-spin" />
            ) : (
              "Continue"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
