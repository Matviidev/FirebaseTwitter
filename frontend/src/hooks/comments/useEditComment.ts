import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { editComment as editCommentApi } from "../../services/commentsService";
import type { Comment } from "../../types";

export const useEditComment = () => {
  const queryClient = useQueryClient();

  const { mutate: editComment, isPending: isUpdating } = useMutation({
    mutationFn: editCommentApi,
    onSuccess: (response, variables) => {
      const updatedComment = response.data;
      const { postId } = variables;
      
      toast.success("Comment was successfully updated!");

      queryClient.setQueriesData(
        { queryKey: ["comments", postId], exact: true },
        (oldData: Comment[] | undefined) => {
          if (!oldData) return oldData;

          return oldData.map((c) =>
            c.id === updatedComment.id ? { ...c, ...updatedComment } : c
          );
        }
      );
    },
    onError: () => {
      toast.error(
        "Something went wrong while updating a comment! Try again later"
      );
    },
  });

  return { editComment, isUpdating };
};
