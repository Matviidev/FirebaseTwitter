import { usePostsByUser } from "../../hooks/posts/usePostsByUser";
import { useUser } from "../../hooks/users/useUser";
import { PostsSkeleton } from "../../components/PostsSkeleton";
import { PostCard } from "../../components/Post";
import { ProfileHeaderSkeleton } from "../../components/ProfileHeaderSkeleton";
import { ProfileHeader } from "./ProfileHeader";
import { useAuthStore } from "../../state/user/useAuthStore";
import { FaSearch } from "react-icons/fa";
import { useParams } from "react-router-dom";

function ProfilePage() {
  const { userId: targetUserId } = useParams<{ userId: string }>();

  const currentUser = useAuthStore((state) => state.user);

  const { user: profileUser, isLoading: isUserLoading } = useUser(targetUserId);
  const { posts, isFetching: isPostsFetching, error } = usePostsByUser(targetUserId);

  if (isUserLoading || (isPostsFetching && !posts)) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <ProfileHeaderSkeleton />
        <PostsSkeleton />
      </div>
    );
  }

  if (error || !profileUser) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="alert alert-error shadow-lg">
          <span>Error loading profile. Please try again later.</span>
        </div>
      </div>
    );
  }

  const postsCount = posts?.length || 0;
  const isMe = currentUser?.id === targetUserId;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <ProfileHeader
        user={profileUser as any}
        isMe={isMe}
      />

      <div className="mt-8">
        {posts && posts.length > 0 ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-base-content">
                Recent Posts
              </h2>
              <div className="badge badge-primary badge-md">
                {postsCount} {postsCount === 1 ? "Post" : "Posts"}
              </div>
            </div>
            <div className="grid gap-6">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  byMe={currentUser?.id === post.author.id}
                />
              ))}
            </div>
          </div>
        ) : (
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
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
