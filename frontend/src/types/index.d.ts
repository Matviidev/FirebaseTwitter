import type { Auth } from "firebase/auth";

export type AuthFormErrors = {
  username?: string;
  email?: string;
  password?: string;
  passwordConfirm?: string;
  phone?: string;
};

export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string | null;
  phone?: string | null;
  metrics: {
    followersCount: number;
    followingCount: number;
    postsCount: number;
  };
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PostMetrics {
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
}

export interface Post {
  id: string;
  title: string;
  isEdited: boolean;
  text: string;
  imageUrl: string | null;
  author: Author;
  reaction: "like" | "dislike" | null;
  metrics: PostMetrics;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaginatedPosts {
  data: Post[];
  count: number;
  nextCursor: string;
}

export interface Like {
  id: string;
  userId: string;
  postId: string;
  type: "like" | "dislike";
  createdAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  parentId: string | null;
  author: Author;
  createdAt: Date;
  updatedAt: Date;
  isEdited: boolean;
}

type Author = {
  id: string;
  displayName: string | null;
  avatarUrl: string | null;
};

declare global {
  interface Window {
    recaptchaVerifier: firebase.auth.RecaptchaVerifier;
  }
}
