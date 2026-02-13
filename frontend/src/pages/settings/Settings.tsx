import { useState } from "react";
import { FaTrash, FaGear } from "react-icons/fa6";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import LogoutButton from "../../components/LogoutButton";
import UserDataSection from "./UserDataSection";
import { useAuthStore } from "../../state/user/useAuthStore";
import { deleteUserAccount } from "../../services/usersService";

function SettingsPage() {
  const user = useAuthStore((state) => state.user);
  const clearUser = useAuthStore((state) => state.clearUser);
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteAccount = async () => {
    if (!user?.id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete your account? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      setIsDeleting(true);
      await deleteUserAccount(user.id);
      toast.success("Account deleted successfully");
      clearUser();
      navigate("/signin");
    } catch (error: any) {
      toast.error("Failed to delete account. Please try again.");
      console.error("Delete account error:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-12">
      <UserDataSection />

      <section className="border-t border-base-300 pt-8">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <FaGear size={15} /> Account Management
        </h2>
        <div className="flex flex-col gap-4 max-w-xs">
          <LogoutButton />
          <button
            className={`btn btn-outline btn-error gap-2 justify-start w-full ${
              isDeleting ? "btn-disabled" : ""
            }`}
            onClick={handleDeleteAccount}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              <>
                <FaTrash size={14} />
                Delete Account
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}

export default SettingsPage;
