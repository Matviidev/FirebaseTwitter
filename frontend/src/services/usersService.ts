import { uploadBytes, ref } from "firebase/storage";
import { storage } from "../lib/firebase.config";
import type { User } from "../types";
import apiClient from "./apiClient";

export const uploadUserAvatar = async (userId: string, file: File) => {
  const extension = file.name.split(".").pop() || "jpeg";
  const storageRef = ref(storage, `avatars/${userId}/image.${extension}`);

  await uploadBytes(storageRef, file);
  console.log("Avatar uploaded! Cloud function will now update Firestore.");
};

export const getMe = async () => {
  const response = await apiClient.get<User>("/users/me");
  return response.data;
};

export const getUserById = async (userId: string) => {
  const response = await apiClient.get<User>(`/users/${userId}`);
  return response.data;
};

interface UpdateUserDataParams {
  userId: string;
  displayName?: string;
  bio?: string;
  email?: string;
  phone?: string;
}

export const updateUserData = async ({
  userId,
  displayName,
  bio,
  email,
  phone,
}: UpdateUserDataParams) => {
  try {
    const response = await apiClient.patch(`/users/${userId}`, {
      displayName,
      bio,
      email,
      phone,
    });

    return { status: response.status, data: response.data };
  } catch (error: any) {
    console.error(
      "Error updating user data: ",
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const deleteUserAccount = async (userId: string) => {
  try {
    const response = await apiClient.delete(`/users/${userId}`);
    return response.data;
  } catch (error: any) {
    console.error(
      "Error deleting user account: ",
      error.response?.data || error.message,
    );
    throw error;
  }
};
