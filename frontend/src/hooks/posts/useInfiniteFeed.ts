import { useInfiniteQuery } from "@tanstack/react-query";
import { getFeed } from "../../services/postsService";
import type { PaginatedPosts } from "../../types";

export const useInfiniteFeed = (limit: number = 10) => {
  return useInfiniteQuery<PaginatedPosts, Error>({
    queryKey: ["feed", "infinite", limit],
    queryFn: ({ pageParam }) => getFeed({ lastId: pageParam as string | undefined, limit }),
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
  });
};
