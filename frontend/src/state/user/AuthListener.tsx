import { useEffect } from "react";
import { useAuthStore } from "./useAuthStore";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../lib/firebase.config";
import { useLoadingStore } from "../loading/useLoadingState";
import { getMe } from "../../services/usersService";

function AuthListener() {
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);
  const setAuthReady = useAuthStore((state) => state.setAuthReady);
  const setLoading = useLoadingStore((state) => state.setLoading);

  useEffect(() => {
    setAuthReady(false);

    const unsubscribeFromAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);

      if (!firebaseUser) {
        clearUser();
        setLoading(false);
        setAuthReady(true);
        return;
      }

      try {
        const userData = await getMe();
        // Force the ID and other fields to be correct
        const finalUser = {
          ...userData,
          id: userData.id || (userData as any).uid || firebaseUser.uid,
          displayName: userData.displayName || firebaseUser.displayName || "Anonymous",
        };
        setUser(finalUser as any);
      } catch (error) {
        console.error("Error fetching user profile:", error);
        // Fallback or clear user if profile fetch fails
        clearUser();
      } finally {
        setLoading(false);
        setAuthReady(true);
      }
    });

    return () => {
      unsubscribeFromAuth();
    };
  }, [setUser, clearUser, setAuthReady, setLoading]);

  return null;
}

export default AuthListener;
