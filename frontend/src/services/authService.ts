import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase.config";
import syncUserToFirestoreAndStore from "../utils/syncUserToFirestoreAndStore";
import type { User } from "../types";
import { useAuthStore } from "../state/user/useAuthStore";

export const signUp = async (
  email: string,
  password: string,
): Promise<User> => {
  try {
    const { user: authUser } = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    await sendEmailVerification(authUser);

    return await syncUserToFirestoreAndStore(authUser, {
      email,
    });
  } catch (error) {
    console.error("Sign-Up Error:", error);
    throw error;
  }
};

export const signIn = async (
  email: string,
  password: string,
): Promise<User> => {
  try {
    const { user: authUser } = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );

    return await syncUserToFirestoreAndStore(authUser);
  } catch (error) {
    console.error("Sign-In Error:", error);
    throw error;
  }
};

export const signInWithGoogle = async (): Promise<User> => {
  try {
    const { user: authUser } = await signInWithPopup(auth, googleProvider);

    return await syncUserToFirestoreAndStore(authUser, {
      email: authUser.email!,
    });
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    throw error;
  }
};

export const logOut = async (): Promise<void> => {
  try {
    await signOut(auth);
    useAuthStore.getState().clearUser();
  } catch (error) {
    console.error("Logout Error:", error);
    throw error;
  }
};
