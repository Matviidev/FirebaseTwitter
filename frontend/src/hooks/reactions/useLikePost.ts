import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { reactToPost, removeReaction } from "../../services/reactionsService";
import type { Post } from "../../types";

type MutationParams = {
  postId: string;
  type?: "like" | "dislike";
  isRemoving?: boolean;
};

export const useLikePost = () => {
  const queryClient = useQueryClient();

  const { mutate: handleReaction, isPending } = useMutation({
    mutationFn: ({ postId, type, isRemoving }: MutationParams) => {
      if (isRemoving) return removeReaction(postId);
      return reactToPost(postId, type!);
    },
    onSuccess: (_, variables) => {
      const { postId, type, isRemoving } = variables;

      const updatePostInCache = (post: Post): Post => {
        if (post.id !== postId) return post;

        const oldReaction = post.reaction; // 'like', 'dislike', or null
        const newReaction = isRemoving ? null : type!;

        let newLikeCount = post.metrics.likeCount;
        if (oldReaction === "like") newLikeCount--; // Was liked, now changing
        if (newReaction === "like") newLikeCount++; // Now liked

        let newDislikeCount = post.metrics.dislikeCount;
        if (oldReaction === "dislike") newDislikeCount--; // Was disliked, now changing
        if (newReaction === "dislike") newDislikeCount++; // Now disliked

        return {
          ...post,
          reaction: newReaction,
          metrics: {
            ...post.metrics,
            likeCount: Math.max(0, newLikeCount),
            dislikeCount: Math.max(0, newDislikeCount),
          },
        };
      };

      const cacheKeys = [["feed"], ["profile"], ["posts"], ["post", postId]];

      cacheKeys.forEach((key) => {
        queryClient.setQueriesData(
          { queryKey: key, exact: false },
          (oldData: any) => {
            if (!oldData) return oldData;

            // Plain array of posts (like in profile page)
            if (Array.isArray(oldData)) {
              return oldData.map(updatePostInCache);
            }

            // Infinite query structure
            if (oldData.pages && Array.isArray(oldData.pages)) {
              return {
                ...oldData,
                pages: oldData.pages.map((page: any) => ({
                  ...page,
                  data: page.data.map(updatePostInCache),
                })),
              };
            }

            if (oldData.data && Array.isArray(oldData.data)) {
              return {
                ...oldData,
                data: oldData.data.map(updatePostInCache),
              };
            }

            // Profile data structure: { author, posts, postsCount }
            if (oldData?.posts && Array.isArray(oldData.posts)) {
              return {
                ...oldData,
                posts: oldData.posts.map(updatePostInCache),
              };
            }

            if (oldData.data?.posts) {
              return {
                ...oldData,
                data: {
                  ...oldData.data,
                  posts: oldData.data.posts.map(updatePostInCache),
                },
              };
            }

            if (oldData.data && !Array.isArray(oldData.data)) {
              return { ...oldData, data: updatePostInCache(oldData.data) };
            }

            // Direct Post object (used by getPostById in PostPage)
            if (oldData && oldData.id === postId) {
              return updatePostInCache(oldData);
            }

            return oldData;
          },
        );
      });
    },
    onError: () => {
      toast.error("Sync failed. Refreshing feed...");
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return { handleReaction, isPending };
};
