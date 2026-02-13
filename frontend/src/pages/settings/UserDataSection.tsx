import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaUser, FaCamera, FaPen } from "react-icons/fa6";
import { useAuthStore } from "../../state/user/useAuthStore";
import { updateUserData, uploadUserAvatar } from "../../services/usersService";
import placeholder from "../../assets/placeholder.svg";
import { useQueryClient } from "@tanstack/react-query";

function UserDataSection() {
  const user = useAuthStore((state) => state.user);
  const syncUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();
  // Current form values
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string | null>(null);
  // Store original values to compare against
  const [originalValues, setOriginalValues] = useState({
    displayName: user?.displayName || "",
    bio: user?.bio || "",
  });

  const [errors, setErrors] = useState<{
    displayName?: string;
    bio?: string;
  }>({});

  const [loading, setLoading] = useState(false);

  // Update original values when user data changes (e.g., after successful update)
  useEffect(() => {
    if (user) {
      const newOriginalValues = {
        displayName: user.displayName || "",
        bio: user.bio || "",
      };
      setOriginalValues(newOriginalValues);
      setDisplayName(newOriginalValues.displayName);
      setBio(newOriginalValues.bio);
    }
  }, [user]);

  useEffect(() => {
    if (avatar) {
      const url = URL.createObjectURL(avatar);
      setAvatarPreviewUrl(url);

      return () => URL.revokeObjectURL(url);
    } else {
      setAvatarPreviewUrl(null);
    }
  }, [avatar]);

  // Detect what fields have actually changed
  const getChangedFields = () => {
    const changedFields: {
      displayName?: string;
      bio?: string;
      avatarFile?: File;
    } = {};

    if (displayName.trim() !== originalValues.displayName) {
      changedFields.displayName = displayName.trim();
    }

    if (bio.trim() !== originalValues.bio) {
      changedFields.bio = bio.trim();
    }

    // Avatar is always considered "changed" if a file is selected
    if (avatar) {
      changedFields.avatarFile = avatar;
    }

    return changedFields;
  };

  // Check if there are any changes to enable/disable submit button
  const hasChanges = () => {
    const changedFields = getChangedFields();
    return Object.keys(changedFields).length > 0;
  };

  const validate = (fieldsToValidate: Record<string, any>) => {
    const newErrors: typeof errors = {};

    // Only validate fields that are being updated
    if ("displayName" in fieldsToValidate) {
      if (!fieldsToValidate.displayName.trim()) {
        newErrors.displayName = "Display name cannot be empty";
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const changedFields = getChangedFields();

    // Don't submit if nothing has changed
    if (Object.keys(changedFields).length === 0) {
      toast.error("No changes detected");
      return;
    }

    // Only validate changed fields
    const validationErrors = validate(changedFields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    setLoading(true);
    try {
      if (changedFields.avatarFile && user?.id) {
        await uploadUserAvatar(user.id, changedFields.avatarFile);
        
        // Optimistic update for UI if only avatar changed or alongside other data
        if (syncUser && user) {
           syncUser({
             ...user,
             avatarUrl: URL.createObjectURL(changedFields.avatarFile)
           });
        }
      }

      // Filter out avatarFile for the API update
      const { avatarFile, ...apiFields } = changedFields;
      
      if (Object.keys(apiFields).length > 0 && user?.id) {
        await updateUserData({ userId: user.id, ...apiFields });
      }

      // Invalidate queries to refresh UI across the app
      if (user?.id) {
        queryClient.invalidateQueries({ queryKey: ["user", user.id] });
        queryClient.invalidateQueries({ queryKey: ["posts", "user", user.id] });
      }

      toast.success("User data updated!");
      setErrors({});

      // Update original values after successful save
      setOriginalValues({
        displayName: displayName.trim(),
        bio: bio.trim(),
      });

      // Clear avatar selection after successful upload
      setAvatar(null);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to update user data"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setAvatar(e.target.files[0]);
    }
  };

  const handleReset = () => {
    setDisplayName(originalValues.displayName);
    setBio(originalValues.bio);
    setAvatar(null);
    setErrors({});
    toast.success("Changes reverted");
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <FaUser size={15} /> User data
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex flex-col gap-6">
          {/* Avatar Selection */}
          <div className="flex items-center gap-8">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-base-300 ring-offset-2 ring-offset-base-100 bg-base-300 relative">
                <img
                  src={avatarPreviewUrl ?? user?.avatarUrl ?? placeholder}
                  alt="profile picture"
                  className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-50"
                />
                <label 
                  htmlFor="avatar-upload" 
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity duration-300"
                >
                  <FaCamera size={24} className="text-base-content" />
                </label>
              </div>
              <input 
                id="avatar-upload" 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleAvatarChange} 
              />
              {avatar && (
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-content text-[10px] px-2 py-0.5 rounded-full font-bold shadow-lg animate-in zoom-in duration-300">
                  NEW
                </div>
              )}
            </div>

            <div>
              <p className="text-sm font-medium text-base-content/60">Account Email</p>
              <p className="text-lg font-semibold text-base-content">{user?.email}</p>
            </div>
          </div>

          {/* Display Name Input */}
          <div className="max-w-md space-y-2">
            <div className="flex justify-between items-end">
              <label className="text-sm font-medium text-base-content/70" htmlFor="displayName">
                Display Name
              </label>
              {displayName.trim() !== originalValues.displayName && (
                <span className="badge badge-warning badge-xs gap-1 font-bold px-2 py-2 animate-in zoom-in duration-300">
                  MODIFIED
                </span>
              )}
            </div>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors">
                <FaPen size={14} />
              </div>
              <input
                id="displayName"
                className="input input-bordered w-full h-12 pl-11 bg-base-200/50 border-base-300 focus:border-primary focus:bg-base-100 transition-all duration-300"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={loading}
                placeholder="Enter your display name"
                maxLength={50}
              />
            </div>
            {errors.displayName && (
              <p className="text-error text-sm mt-1.5 flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
                <span className="w-1.5 h-1.5 rounded-full bg-error" /> {errors.displayName}
              </p>
            )}
          </div>

          {/* Bio Input */}
          <div className="max-w-md space-y-2">
            <div className="flex justify-between items-end">
              <label className="text-sm font-medium text-base-content/70" htmlFor="bio">
                Bio
              </label>
              {bio.trim() !== originalValues.bio && (
                <span className="badge badge-warning badge-xs gap-1 font-bold px-2 py-2 animate-in zoom-in duration-300">
                  MODIFIED
                </span>
              )}
            </div>
            <textarea
              id="bio"
              className="textarea textarea-bordered w-full h-32 bg-base-200/50 border-base-300 focus:border-primary focus:bg-base-100 transition-all duration-300 resize-none text-base"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              disabled={loading}
              placeholder="Tell us about yourself..."
              maxLength={160}
            />
            <div className="flex justify-end">
              <span className={`text-[10px] font-bold ${bio.length >= 150 ? 'text-warning' : 'text-base-content/30'}`}>
                {bio.length}/160
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4 border-t border-base-300">
          <button
            type="submit"
            className={`btn btn-primary min-w-[140px] ${
              !hasChanges() ? "btn-disabled" : ""
            }`}
            disabled={loading || !hasChanges()}
          >
            {loading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              `Save Changes${
                hasChanges()
                  ? ` (${Object.keys(getChangedFields()).length})`
                  : ""
              }`
            )}
          </button>

          {hasChanges() && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleReset}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default UserDataSection;
