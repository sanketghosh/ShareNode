// packages
import { toast } from "sonner";
import { Loader2Icon, Trash2Icon } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import { deleteTagAction } from "@/pages/tags/actions/tag.action";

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

export function DeleteTagAlert({
  tagId,
  postCount,
}: {
  tagId: string;
  postCount: number;
}) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteTagAction,
    onSuccess: () => {
      toast.success("Tag has been deleted.");
      queryClient.invalidateQueries({
        queryKey: ["fetch-tags"],
      });
    },
    onError: () => {
      toast.error("Failed to delete tag.");
    },
  });

  function deleteTagHandler(id: string) {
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
            This action cannot be undone. This will permanently delete this tag
            and remove data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={mutation.isPending}
            onClick={() => deleteTagHandler(tagId)}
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
