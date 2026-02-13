import placeholder from "../assets/placeholder.svg";
import type { Post } from "../types";
import { formatDate } from "../utils/formatDate";
import { BsThreeDots } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import { FaPen, FaTrash } from "react-icons/fa6";
import { useDeletePost } from "../hooks/posts/useDeletePost";
import Reactions from "./Reactions";

type PostCardProps = {
  post: Post;
  byMe: boolean;
  isClickable?: boolean;
};

export const PostCard = ({ post, byMe, isClickable = true }: PostCardProps) => {
  const { deletePost, isDeleting } = useDeletePost();
  const navigate = useNavigate();

  const handleDeletePost = async () => {
    deletePost(post.id, {
      onSuccess: () => {
        if (!isClickable) {
          navigate("/");
        }
      },
    });
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isClickable) return;

    const target = e.target as HTMLElement;

    if (
      target.closest(
        'a, button, input, p, textarea, select, label, .dropdown, [role="button"], [data-no-nav]',
      )
    ) {
      return;
    }

    const sel = window.getSelection?.();
    if (sel && sel.toString()) return;

    navigate(`/post/${post.id}`);
  };

  const author = post.author;
  const handleProfileRedirect = () => {
    navigate(`/profile/${post.author.id}`);
  };
  return (
    <div
      onClick={handleCardClick}
      tabIndex={isClickable ? 0 : -1}
      className={`card bg-base-100 ${
        isClickable
          ? "cursor-pointer hover:shadow-xl hover:border-base-300"
          : ""
      }  transition-all duration-300 border border-base-300 `}
    >
      <div className="card-body p-4">
        <div className={`flex ${post.imageUrl ? "flex-col md:flex-row gap-6" : "flex-col"}`}>
          <div className="flex-1 flex flex-col">
            {/* Post Header */}
            <div className="w-full flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="avatar">
                  <div className="w-10 h-10 rounded-full">
                    <img
                      src={author?.avatarUrl || placeholder}
                      alt={author?.displayName || "User avatar"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p
                      className="font-semibold text-base-content text-base cursor-pointer hover:underline"
                      onClick={handleProfileRedirect}
                    >
                      {author?.displayName}
                    </p>
                    <span className="text-sm text-base-content/40">
                      @{author?.id.slice(0, 5)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-base-content/60">
                    <span>{formatDate(post.createdAt)}</span>
                    {post.isEdited && (
                      <>
                        <span>•</span>
                        <span className="text-base-content/30">Edited</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {byMe && (
                <div className="dropdown dropdown-left self-start" data-no-nav>
                  <div tabIndex={0} role="button" className="bg-none w-min">
                    <BsThreeDots size={18} />
                  </div>
                  <ul
                    tabIndex={0}
                    className="dropdown-content menu bg-base-100 rounded-box z-1 w-40 p-2 shadow-sm"
                  >
                    <li>
                      <Link to={`/post/${post.id}/edit/`}>
                        <FaPen size={14} /> Edit
                      </Link>
                    </li>
                    <li>
                      <button onClick={handleDeletePost} disabled={isDeleting}>
                        <FaTrash size={14} />
                        Delete
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className="mb-2 flex-1">
              <h2 className="card-title text-base mb-1 text-base-content leading-tight">
                {post.title}
              </h2>
              <p className="text-sm text-base-content/80 leading-snug line-clamp-2">
                {post.text}
              </p>
            </div>

            {/* Post Actions */}
            <div className="mt-auto">
              <Reactions post={post} />
            </div>
          </div>

          {/* Right Column: Image (if exists) */}
          {post.imageUrl && (
            <div className="md:w-1/4 flex flex-col">
              <figure className="flex-shrink-0 flex justify-center items-start">
                <img
                  src={post.imageUrl}
                  alt="Post"
                  className="w-full max-h-[300px] object-contain rounded-lg border border-base-300"
                />
              </figure>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
