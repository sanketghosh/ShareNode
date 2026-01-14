import { Trash2Icon } from "lucide-react";
import { Button } from "../ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosAPI } from "@/lib/axios-api";
import { toast } from "sonner";

export function DeletePostButton({ id }: { id: string }) {
  const queryClient = useQueryClient();

  const deleteAction = async (id: string) => {
    const res = await AxiosAPI.delete(`/api/v1/posts/${id}`);
    return res;
  };

  const mutation = useMutation({
    mutationFn: deleteAction,
    onSuccess: () => {
      toast.success("The post has been deleted");
      queryClient.invalidateQueries({
        queryKey: ["list-posts"],
      });
    },
    onError: () => {
      toast.error("Fails to delete post.");
    },
  });

  function handleDeletePost() {
    mutation.mutate(id);
  }

  return (
    <Button variant="destructive" type="button" onClick={handleDeletePost}>
      <Trash2Icon />
      Delete Post
    </Button>
  );
}
