import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import GoogleSignInButton from "../../components/GoogleSignInButton";
import validateAuthForm from "../../utils/validateAuthForm";
import { signIn, logOut } from "../../services/authService";
import { auth } from "../../lib/firebase.config";
import type { AuthFormErrors } from "../../types";

function SigninPage() {
  // Email/password state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<AuthFormErrors>({});

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Email/password submit
  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAuthForm(email, password);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);
      await signIn(email, password);
      if (!auth.currentUser?.emailVerified) {
        toast.error("Please verify your email before signing in");
        await logOut();
        navigate("/verify-email");
        return;
      }
      toast.success("Signed in successfully");
      navigate("/");
    } catch (error: any) {
      if (error.code === "auth/invalid-credential") {
        toast.error("Invalid email or password");
      } else if (error.code === "auth/user-not-found") {
        toast.error("User with such email does not exist");
      } else {
        toast.error("Something went wrong!");
      }
      console.error("Signin error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen p-10 m-2">
      <div className="w-full max-w-2xl shadow-2xl p-10 rounded-2xl">
        {/* Title */}
        <div className="flex justify-center gap-3 mb-6 text-center">
          <h1 className="text-3xl font-semibold">
            SIGN IN
          </h1>
        </div>

        <div className="h-50">
          {/* Email/Password Form */}
          <form className="space-y-4" onSubmit={handleEmailSignIn}>
            <div>
              <label className="label">
                <span className="text-base label-text">Email*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your email"
                className="w-full input input-bordered"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <span className="text-sm text-[var(--color-error)]">
                  {errors.email}
                </span>
              )}
            </div>

            <div>
              <label className="label">
                <span className="text-base label-text">Password*</span>
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full input input-bordered"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <span className="text-sm text-[var(--color-error)]">
                  {errors.password}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary rounded w-full"
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-6">
          <span>
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="underline hover:text-[var(--color-accent)]"
            >
              Click here to sign up
            </Link>
          </span>
          <div className="mt-6 justify-self-center">
            <GoogleSignInButton />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SigninPage;
