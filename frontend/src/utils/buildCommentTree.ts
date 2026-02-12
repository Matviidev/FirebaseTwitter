import type { Comment } from "../types";

export type CommentNode = Comment & { replies: CommentNode[] };

export function buildCommentTree(comments: Comment[]): CommentNode[] {
  const map = new Map<string, CommentNode>();
  const roots: CommentNode[] = [];

  comments.forEach((comment) => {
    map.set(comment.id, { ...comment, replies: [] });
  });

  comments.forEach((comment) => {
    const node = map.get(comment.id)!;

    if (comment.parentId) {
      const parent = map.get(comment.parentId);
      if (parent) {
        parent.replies.push(node);
      } else {
        roots.push(node);
      }
    } else {
      roots.push(node);
    }
  });

  const sortTree = (nodes: CommentNode[]) => {
    nodes.sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return timeA - timeB;
    });

    nodes.forEach((node) => {
      if (node.replies.length > 0) {
        sortTree(node.replies);
      }
    });
  };

  sortTree(roots);

  return roots;
}
