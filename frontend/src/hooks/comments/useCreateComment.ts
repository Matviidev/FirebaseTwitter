import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createComment as createCommentApi } from "../../services/commentsService";
import type { Post, Comment } from "../../types";
import { useAuthStore } from "../../state/user/useAuthStore";

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const { mutate: createComment, isPending: isCreating } = useMutation({
    mutationFn: createCommentApi,
    onSuccess: (response) => {
      const newComment: Comment = {
        ...response.data,
        author: {
          id: user?.id || "",
          displayName: user?.displayName || "Unknown",
          avatarUrl: user?.avatarUrl || null,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Update comments list
      queryClient.setQueriesData(
        { queryKey: ["comments", newComment.postId], exact: true },
        (oldData: Comment[] | undefined) => {
          if (!oldData) return [newComment];
          return [newComment, ...oldData];
        }
      );

      // Update post comment count
      queryClient.setQueriesData(
        { queryKey: ["post", newComment.postId], exact: true },
        (oldData: Post | undefined) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            metrics: {
              ...oldData.metrics,
              commentCount: (oldData.metrics.commentCount || 0) + 1,
            },
          };
        }
      );

      toast.success("Comment was successfully created!");
    },
    onError: () => {
      toast.error(
        "Something went wrong while creating a comment! Try again later"
      );
    },
  });

  return { createComment, isCreating };
};
