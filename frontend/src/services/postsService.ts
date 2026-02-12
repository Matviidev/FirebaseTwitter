import { uploadBytes, ref } from "firebase/storage";
import { storage } from "../lib/firebase.config";
import type { PaginatedPosts, Post } from "../types";
import apiClient from "./apiClient";

export const createPost = async ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => {
  try {
    const response = await apiClient.post("/posts", { title, text: content });

    return { status: response.status, data: response.data as Post };
  } catch (error: any) {
    console.error(
      "Error creating a post ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const uploadPostImage = async (postId: string, file: File) => {
  const extension = file.name.split(".").pop() || "jpeg";
  const storageRef = ref(storage, `posts/${postId}/image.${extension}`);

  await uploadBytes(storageRef, file);
  console.log("Uploaded! Cloud function will now update Firestore.");
};

//edit post
export const editPost = async ({
  id,
  title,
  content,
  removeImage,
}: {
  id: string;
  title: string;
  content: string;
  removeImage: boolean;
}) => {
  try {
    const response = await apiClient.patch(`/posts/${id}`, {
      title,
      text: content,
      removeImage,
    });

    return { status: response.status, data: response.data as Post };
  } catch (error: any) {
    console.error(
      "Error occured while post edit ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const getAllPosts = async ({
  search,
  page = 1,
  limit = 5,
}: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  try {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    params.append("page", page.toString());
    params.append("limit", limit.toString());

    const response = await apiClient.get(`/posts?${params.toString()}`);

    return response.data;
  } catch (error: any) {
    console.error(
      "Error fetching posts:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const getFeed = async ({
  lastId,
  limit = 10,
}: {
  lastId?: string;
  limit?: number;
}) => {
  try {
    const params = new URLSearchParams();

    if (limit) params.append("limit", limit.toString());
    if (lastId) params.append("lastId", lastId);

    const response = await apiClient.get<PaginatedPosts>(
      `/posts/feed?${params.toString()}`,
    );

    return response.data;
  } catch (error: any) {
    console.error(
      "Error fetching feed:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const getPostById = async (postId: string) => {
  try {
    const response = await apiClient.get<Post>(`/posts/${postId}`);
    return response.data;
  } catch (error: any) {
    console.error(
      "Error fetching post ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const getAllPostsByUserId = async (userId: string) => {
  try {
    const response = await apiClient.get<Post[]>(`/posts/users/${userId}`);
    return response.data;
  } catch (error: any) {
    console.error(
      "Error fetching posts ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

//delete post
export const deletePost = async (id: string) => {
  try {
    const response = await apiClient.delete(`/posts/${id}`);
    return {
      status: response.status,
      message: response.data.message,
    };
  } catch (error: any) {
    console.error(
      "Error deleting post ",
      error.response?.data || error.message,
    );
    throw error;
  }
};
