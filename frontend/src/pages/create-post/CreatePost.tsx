import { useState, type ChangeEvent } from "react";
import { useAuthStore } from "../../state/user/useAuthStore";
import { useCreatePost } from "../../hooks/posts/useCreatePost";
import toast from "react-hot-toast";
import { FaImages, FaPen, FaX } from "react-icons/fa6";

function CreatePostPage() {
  const user = useAuthStore((state) => state.user);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { createPost, isCreating } = useCreatePost();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PNG and JPG files are allowed");
      return;
    }

    const maxSize = 10 * 1024 * 1024; // 5 MB
    if (file.size > maxSize) {
      toast.error("Image must be smaller than 10MB");
      return;
    }

    setPhoto(file);

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setPhoto(null);
    setImagePreview(null);
    const fileInput = document.getElementById(
      "photo-input"
    ) as HTMLInputElement | null;
    if (fileInput) fileInput.value = "";
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setPhoto(null);
    setImagePreview(null);
    // Reset file input
    const fileInput = document.getElementById(
      "photo-input"
    ) as HTMLInputElement | null;
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!user) return;
    if (!title.trim() || !content.trim()) {
      toast.error("Post must have a title and content");
      return;
    }
    createPost({ title, content, photoFile: photo });
  };

  const isFormDirty = title.trim() || content.trim() || photo;

  return (
    <div className="mx-auto p-6 min-h-screen">
      {/* Form */}
      <div className="space-y-6">
        {/* Title Input */}
        <div>
          <label className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-base-content/70">
              Title <span className="text-error">*</span>
            </span>
            <span className="text-xs text-base-content/50">{title.length}/100</span>
          </label>
          <input
            type="text"
            placeholder="Give your post a catchy title..."
            className="input input-bordered w-full h-12"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
          />
        </div>

        {/* Content Textarea */}
        <div>
          <label className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-base-content/70">
              Content <span className="text-error">*</span>
            </span>
            <span className="text-xs text-base-content/50">
              {content.length}/1000
            </span>
          </label>
          <textarea
            placeholder="What's on your mind? Share your thoughts..."
            className="textarea textarea-bordered w-full resize-none h-48"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={1000}
          />
        </div>

        {/* Image Upload Section */}
        <div>
          <label className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-base-content/70">
              Add Image
            </span>
            <span className="text-xs text-base-content/50">Max 5MB</span>
          </label>

          {/* Image Preview */}
          {imagePreview ? (
            <div className="relative mb-4">
              <div className="rounded-xl overflow-hidden border border-base-300 bg-base-200 flex justify-center">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-w-full max-h-[400px] object-contain"
                />
              </div>
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-3 right-3 w-8 h-8 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors flex items-center justify-center backdrop-blur-sm"
                title="Remove image"
              >
                <FaX size={12} />
              </button>
            </div>
          ) : (
            /* Upload Area */
            <div className="relative">
              <label
                htmlFor="photo-input"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-base-300 rounded-xl cursor-pointer bg-base-200/50 hover:bg-base-200 hover:border-primary transition-all group"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FaImages
                    size={40}
                    className="text-base-content/40 group-hover:text-primary transition-colors mb-3"
                  />
                  <p className="mb-2 text-sm text-base-content/60">
                    <span className="font-semibold">Click to upload</span> or drag
                    and drop
                  </p>
                  <p className="text-xs text-base-content/40">PNG or JPG (MAX. 5MB)</p>
                </div>
                <input
                  id="photo-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={handleSubmit}
            className="btn btn-primary flex-1  py-3 px-6  flex items-center justify-center gap-2"
            disabled={isCreating || !title.trim() || !content.trim()}
          >
            {isCreating ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              <>
                <FaPen />
                Post
              </>
            )}
          </button>

          {isFormDirty && (
            <button
              type="button"
              onClick={resetForm}
              className="btn btn-outline"
              disabled={isCreating}
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreatePostPage;
