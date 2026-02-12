import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteComment as deleteCommentApi } from "../../services/commentsService";
import type { Post, Comment } from "../../types";

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  const { mutate: deleteComment, isPending: isDeleting } = useMutation({
    mutationFn: deleteCommentApi,
    onSuccess: (_, variables) => {
      const { postId, commentId } = variables;

      // Manually update comments cache
      queryClient.setQueriesData(
        { queryKey: ["comments", postId], exact: true },
        (oldData: Comment[] | undefined) => {
          if (!oldData) return oldData;
          return oldData.filter((c) => c.id !== commentId);
        }
      );

      // Manually update post metrics
      queryClient.setQueriesData(
        { queryKey: ["post", postId], exact: true },
        (oldData: Post | undefined) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            metrics: {
              ...oldData.metrics,
              commentCount: Math.max(0, (oldData.metrics.commentCount || 0) - 1),
            },
          };
        }
      );

      toast.success("Comment was successfully deleted!");
    },
    onError: () => {
      toast.error(
        "Something went wrong while deleting a comment! Try again later"
      );
    },
  });

  return { deleteComment, isDeleting };
};
