import { useQuery } from "@tanstack/react-query";
import { getAllPostsByUserId } from "../../services/postsService";
import { useAuthStore } from "../../state/user/useAuthStore";

export const usePostsByUser = (targetUserId?: string) => {
  const currentUserId = useAuthStore((state) => state.user?.id);

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["posts", "user", targetUserId, currentUserId],
    queryFn: () => {
      if (!targetUserId) throw new Error("Target User ID is required");
      return getAllPostsByUserId(targetUserId);
    },
    enabled: !!targetUserId,
    staleTime: 1000 * 60 * 5,
  });

  return {
    posts: data,
    isFetching: isLoading || isFetching,
    error,
  };
};
