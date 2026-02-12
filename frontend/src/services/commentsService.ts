import type { Comment } from "../types";
import apiClient from "./apiClient";

export const createComment = async ({
  postId,
  content,
  parentId,
}: {
  postId: string;
  content: string;
  parentId?: string | null;
}) => {
  try {
    const response = await apiClient.post(`/posts/${postId}/comments`, {
      text: content,
      parentId,
    });

    return { status: response.status, data: response.data as Comment };
  } catch (error: any) {
    console.error(
      "Error creating a comment ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const editComment = async ({
  postId,
  commentId,
  content,
}: {
  postId: string;
  commentId: string;
  content: string;
}) => {
  try {
    const response = await apiClient.patch(
      `/posts/${postId}/comments/${commentId}`,
      {
        text: content,
      },
    );

    return { status: response.status, data: response.data as Comment };
  } catch (error: any) {
    console.error(
      "Error updating a comment ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const deleteComment = async ({
  postId,
  commentId,
}: {
  postId: string;
  commentId: string;
}) => {
  try {
    const response = await apiClient.delete(
      `/posts/${postId}/comments/${commentId}`,
    );

    return { status: response.status, data: response.data };
  } catch (error: any) {
    console.error(
      "Error deleting a comment ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const getCommentsForPost = async ({ postId }: { postId: string }) => {
  try {
    const response = await apiClient.get<Comment[]>(
      `/posts/${postId}/comments`,
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Error getting comments for post",
      error.response?.data || error.message,
    );
    throw error;
  }
};
