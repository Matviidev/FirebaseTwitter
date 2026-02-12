import type { Like } from "../types";
import apiClient from "./apiClient";

export const reactToPost = async (postId: string, type: "like" | "dislike") => {
  try {
    const response = await apiClient.post<Like>(`/posts/${postId}/likes`, {
      type,
    });
    return {
      status: response.status,
      data: response.data,
    };
  } catch (error: any) {
    console.error("Error liking post ", error.response?.data || error.message);
    throw error;
  }
};

export const removeReaction = async (postId: string) => {
  try {
    const response = await apiClient.delete(`/posts/${postId}/likes`);
    return {
      status: response.status,
      data: response.data,
    };
  } catch (error: any) {
    console.error(
      "Error removing post reaction",
      error.response?.data || error.message,
    );
    throw error;
  }
};
