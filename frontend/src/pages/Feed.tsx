import { useEffect } from "react";
import { useAuthStore } from "../state/user/useAuthStore";
import { PostsSkeleton } from "../components/PostsSkeleton";
import type { Post } from "../types";
import { PostCard } from "../components/Post";
import { FaSearch } from "react-icons/fa";
import { AlgoliaSearch } from "../components/SearchInput";
import { useInfiniteFeed } from "../hooks/posts/useInfiniteFeed";
import { useInView } from "react-intersection-observer";

export default function FeedPage() {
  const user = useAuthStore((state) => state.user);
  const { ref, inView } = useInView();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
    error,
  } = useInfiniteFeed(10);

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (error && !isFetching) {
    return (
      <div className="alert alert-error shadow-lg max-w-4xl mx-auto ">
        <span>Error loading feed. Please try again later.</span>
      </div>
    );
  }

  const allPosts = data?.pages.flatMap((page) => page.data) || [];

  return (
    <div className="space-y-0">
      <AlgoliaSearch />
      <div className="space-y-6">
        {allPosts.length > 0 ? (
          <>
            <div className="grid gap-6">
              {allPosts.map((post: Post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  byMe={user!.id === post.author.id}
                />
              ))}
            </div>

            {/* Intersection Observer Trigger */}
            <div ref={ref} className="py-10 flex justify-center">
              {isFetchingNextPage ? (
                <span className="loading loading-dots loading-lg text-primary"></span>
              ) : hasNextPage ? (
                <span className="text-stone-400 text-sm italic">
                  Scroll for more...
                </span>
              ) : (
                <span className="text-stone-400 text-sm italic">
                  You've reached the end!
                </span>
              )}
            </div>
          </>
        ) : isFetching ? (
          <PostsSkeleton />
        ) : (
          <PostsNotFound />
        )}
      </div>
    </div>
  );
}
function PostsNotFound() {
  return (
    <div className="text-center py-16">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-base-200 flex items-center justify-center">
          <FaSearch className="text-base-content/40" size={25} />
        </div>
        <h3 className="text-2xl font-semibold text-base-content mb-3">
          No posts yet
        </h3>
        <p className="text-base-content/60 text-lg">Check back later!</p>
      </div>
    </div>
  );
}
