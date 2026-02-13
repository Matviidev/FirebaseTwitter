import { FaSadTear } from "react-icons/fa";
import { Link } from "react-router-dom";
import { PostCard } from "../../components/Post";
import { PostSkeleton } from "../../components/PostSkeleton";
import { usePost } from "../../hooks/posts/usePost";
import { useAuthStore } from "../../state/user/useAuthStore";
import CommentsSection from "./CommentsSection";

function PostPage() {
  const user = useAuthStore((state) => state.user);
  const { post, isFetching, error } = usePost();

  if (isFetching && !post) return <PostSkeleton />;

  if (error || !post) {
    return (
      <div className="text-center py-20">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-base-200 flex items-center justify-center">
            <FaSadTear className="text-base-content/40" size={40} />
          </div>
          <h3 className="text-3xl font-bold text-base-content mb-4">
            Post not found
          </h3>
          <p className="text-base-content/60 text-lg mb-8">
            The post you're looking for doesn't exist or has been deleted.
          </p>
          <Link to="/" className="btn btn-primary px-8">
            Back to Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <PostCard
        post={post!}
        byMe={user?.id === post!.author.id}
        isClickable={false}
      />
      <CommentsSection post={post!} />
    </div>
  );
}

export default PostPage;
