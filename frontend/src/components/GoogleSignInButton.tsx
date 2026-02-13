import toast from "react-hot-toast";
import { signInWithGoogle } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

function GoogleSignInButton() {
  const navigate = useNavigate();

  const handleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      if (user && user.username) {
        toast.success(`Welcome back, ${user.username}!`);
        navigate("/");
      } else if (user && !user.username) {
        toast.success(`Welcome, ${user.email}!`);
        navigate("/");
      }
    } catch (error) {
      toast.error("Failed to sign in with Google.");
    }
  };

  return (
    <button
      onClick={handleSignIn}
      type="button"
      className="group relative flex items-center justify-center gap-3 w-full px-6 py-3.5 text-sm font-semibold text-base-content bg-base-100 border border-base-300 rounded-xl transition-all duration-300 hover:bg-base-200 hover:border-base-content/20 hover:shadow-lg active:scale-[0.98] overflow-hidden"
    >
      <div className="absolute inset-0 w-8 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-20 group-hover:animate-shimmer" />
      <FcGoogle size={22} className="relative z-10 transition-transform duration-300 group-hover:scale-110" />
      <span className="relative z-10">Continue with Google</span>
    </button>
  );
}

export default GoogleSignInButton;
