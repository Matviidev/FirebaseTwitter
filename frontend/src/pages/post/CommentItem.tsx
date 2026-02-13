import { useState } from "react";
import placeholder from "../../assets/placeholder.svg";
import { formatDate } from "../../utils/formatDate";
import { FaCheck, FaPen, FaTrash, FaX } from "react-icons/fa6";
import { PiChatCircle } from "react-icons/pi";
import { BsThreeDots } from "react-icons/bs";
import type { Comment } from "../../types";
import { useAuthStore } from "../../state/user/useAuthStore";

interface CommentWithReplies extends Comment {
  replies: CommentWithReplies[];
}

interface CommentItemProps {
  comment: CommentWithReplies;
  isPostOwner?: boolean;
  navigate: (path: string) => void;
  onReply: (commentId: string) => void;
  onEditStart: (comment: Comment) => void;
  onDelete: (comment: Comment) => void;
  editingCommentId: string | null;
  editingContent: string;
  setEditingContent: (content: string) => void;
  handleEditSave: (comment: Comment) => void;
  handleEditCancel: () => void;
  replyingToId: string | null;
  setReplyingToId: (commentId: string | null) => void;
  handleReplySubmit: (commentId: string, content: string) => void;
  isUpdating: boolean;
  isDeleting: boolean;
  isCreating: boolean;
}

function CommentItem({
  comment,
  isPostOwner,
  navigate,
  onReply,
  onEditStart,
  onDelete,
  editingCommentId,
  editingContent,
  setEditingContent,
  handleEditSave,
  handleEditCancel,
  replyingToId,
  setReplyingToId,
  handleReplySubmit,
  isUpdating,
  isDeleting,
  isCreating,
}: CommentItemProps) {
  const store = useAuthStore();
  const user = store.user;
  const [replyContent, setReplyContent] = useState("");

  const canEdit = user && comment.userId === user.id;
  const canDelete = canEdit || isPostOwner;

  return (
    <li className="pb-3 border-b border-base-300">
      <div className="flex justify-between gap-3">
        {/* Avatar */}
        <div className="flex items-center gap-3 w-full">
          <div className="avatar self-start flex flex-col gap-2 h-full">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img
                src={comment.author?.avatarUrl || placeholder}
                alt={comment.author?.displayName || "User avatar"}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Comment content */}
          <div className="w-full">
            <div className="flex items-center gap-2 text-[14px] text-base-content/60 whitespace-nowrap mb-1">
              <div className="flex items-center gap-2">
                <p
                  className="font-semibold text-base-content text-md cursor-pointer hover:underline "
                  onClick={() => navigate(`/profile/${comment.userId}`)}
                >
                  {comment.author?.displayName || "[deleted]"}
                </p>
                <span className="text-base-content/40">
                  @{comment.userId.slice(0, 5)}
                </span>
              </div>
            </div>

            {/* Editing vs normal display */}
            {editingCommentId === comment.id ? (
              <div className="flex flex-col gap-2 items-center mt-1">
                <textarea
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                  className="textarea textarea-bordered w-full resize-none text-[16px]"
                  disabled={isUpdating}
                  rows={2}
                />
                <div className="self-end flex gap-2">
                  <button
                    onClick={() => handleEditSave(comment)}
                    disabled={isUpdating}
                    className="btn btn-sm btn-ghost text-success"
                  >
                    <FaCheck size={18} />
                  </button>
                  <button
                    onClick={handleEditCancel}
                    disabled={isUpdating}
                    className="btn btn-sm btn-ghost text-error"
                  >
                    <FaX size={15} />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-[16px] text-justify break-words">
                  {comment.text}
                </p>
                <div className="flex items-center gap-2 text-xs text-base-content/40 mt-1">
                  <span>{formatDate(comment.createdAt)}</span>
                  {comment.isEdited && (
                    <>
                      <span>•</span>
                      <span className="text-base-content/30">Edited</span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Actions Menu */}
        <div className="dropdown dropdown-left dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-xs btn-circle text-base-content/40"
          >
            <BsThreeDots size={16} />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu menu-sm bg-base-100 rounded-box z-[1] w-32 p-2 shadow-lg border border-base-300"
          >
            <li>
              <button
                onClick={() => {
                  onReply(comment.id);
                  setReplyingToId(comment.id);
                }}
              >
                <PiChatCircle size={14} /> Reply
              </button>
            </li>
            {canEdit && (
              <li>
                <button onClick={() => onEditStart(comment)}>
                  <FaPen size={12} /> Edit
                </button>
              </li>
            )}
            {canDelete && (
              <li>
                <button className="text-error" onClick={() => onDelete(comment)}>
                  <FaTrash size={12} /> Delete
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Reply form */}
      {replyingToId === comment.id && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!replyContent.trim()) return;
            handleReplySubmit(comment.id, replyContent);
            setReplyContent("");
            setReplyingToId(null);
          }}
          className="ml-10 mt-3 flex gap-2"
        >
          <input
            type="text"
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder={`Reply to ${comment.author?.displayName || "user"}...`}
            className="input input-bordered input-sm flex-1"
            disabled={isCreating}
            autoFocus
          />
          <button
            type="submit"
            className="btn btn-primary btn-sm"
            disabled={isCreating || !replyContent.trim()}
          >
            {isCreating ? "..." : "Send"}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setReplyingToId(null)}
          >
            <FaX size={10} />
          </button>
        </form>
      )}

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <ul className="ml-10 mt-3 flex flex-col gap-3 border-l-2 border-base-300 pl-4">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              isPostOwner={isPostOwner}
              navigate={navigate}
              onReply={onReply}
              onEditStart={onEditStart}
              onDelete={onDelete}
              editingCommentId={editingCommentId}
              editingContent={editingContent}
              setEditingContent={setEditingContent}
              handleEditSave={handleEditSave}
              handleEditCancel={handleEditCancel}
              replyingToId={replyingToId}
              setReplyingToId={setReplyingToId}
              handleReplySubmit={handleReplySubmit}
              isUpdating={isUpdating}
              isDeleting={isDeleting}
              isCreating={isCreating}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default CommentItem;
