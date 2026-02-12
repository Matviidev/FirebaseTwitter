import { useQuery } from "@tanstack/react-query";
import { getUserById } from "../../services/usersService";

export const useUser = (userId?: string) => {
  const { data: user, isLoading, isFetching, error } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => {
      if (!userId) throw new Error("User ID is required");
      return getUserById(userId);
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
  });

  return {
    user,
    isLoading: isLoading || isFetching,
    error,
  };
};
