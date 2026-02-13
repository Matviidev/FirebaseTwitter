import {
  PiChatCircle,
  PiHeart,
  PiHeartDuotone,
  PiHeartFill,
  PiThumbsDown,
  PiThumbsDownDuotone,
  PiThumbsDownFill,
} from "react-icons/pi";
import type { Post } from "../types";
import { useLikePost } from "../hooks/reactions/useLikePost";
import { useNavigate } from "react-router-dom";

function Reactions({ post }: { post: Post }) {
  const navigate = useNavigate();
  const { handleReaction, isPending } = useLikePost();

  const handleLikeClick = () => {
    if (post.reaction === "like") {
      handleReaction({ postId: post.id, isRemoving: true });
    } else {
      handleReaction({ postId: post.id, type: "like" });
    }
  };

  const handleDislikeClick = () => {
    // If already disliked, remove it. Otherwise, add dislike.
    if (post.reaction === "dislike") {
      handleReaction({ postId: post.id, isRemoving: true });
    } else {
      handleReaction({ postId: post.id, type: "dislike" });
    }
  };

  const handleGoToPost = () => {
    navigate(`/post/${post.id}`);
  };

  return (
    <div className="flex items-center gap-3 pt-2 border-t border-base-200 text-stone-500">
      {/* Like Section */}
      <div
        className="flex items-center gap-1.5 p-1 cursor-pointer hover:bg-base-300 rounded-lg transition ease-in-out duration-300"
        data-no-nav
      >
        {isPending ? (
          <PiHeartDuotone size={20} className="animate-pulse" />
        ) : post.reaction === "like" ? (
          <PiHeartFill
            size={20}
            className="text-primary"
            onClick={handleLikeClick}
          />
        ) : (
          <PiHeart size={20} onClick={handleLikeClick} />
        )}
        <span className="text-xs font-medium">{post.metrics.likeCount}</span>
      </div>

      {/* Dislike Section */}
      <div
        className="flex items-center gap-1.5 p-1 cursor-pointer hover:bg-base-300 rounded-lg transition ease-in-out duration-300"
        data-no-nav
      >
        {isPending ? (
          <PiThumbsDownDuotone size={20} className="animate-pulse" />
        ) : post.reaction === "dislike" ? (
          <PiThumbsDownFill
            size={20}
            className="text-stone-400"
            onClick={handleDislikeClick}
          />
        ) : (
          <PiThumbsDown size={20} onClick={handleDislikeClick} />
        )}
        <span className="text-xs font-medium">{post.metrics.dislikeCount}</span>
      </div>

      {/* Comment Section */}
      <div
        className="flex items-center gap-1.5 p-1 cursor-pointer hover:bg-base-300 rounded-lg transition ease-in-out duration-300"
        data-no-nav
      >
        <PiChatCircle size={20} onClick={handleGoToPost} />
        <span className="text-xs font-medium">{post.metrics.commentCount}</span>
      </div>
    </div>
  );
}

export default Reactions;
