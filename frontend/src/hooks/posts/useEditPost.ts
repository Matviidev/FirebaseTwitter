import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  editPost as editPostApi,
  uploadPostImage,
} from "../../services/postsService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../state/user/useAuthStore";

export const useEditPost = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const { mutate: editPost, isPending: isUpdating } = useMutation({
    mutationFn: async ({
      id,
      title,
      content,
      photoFile,
      removeImage,
    }: {
      id: string;
      title: string;
      content: string;
      photoFile?: File | null;
      removeImage: boolean;
    }) => {
      const result = await editPostApi({ id, title, content, removeImage });
      if (photoFile) {
        await uploadPostImage(id, photoFile);
        // Inject local URL for immediate display
        result.data.imageUrl = URL.createObjectURL(photoFile);
      } else if (removeImage) {
        result.data.imageUrl = null;
      }
      return result;
    },
    onSuccess: (result) => {
      // Seed the cache so PostPage shows the image immediately
      queryClient.setQueryData(["post", result.data.id], result.data);
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["profile", user?.id] });

      toast.success("Post was successfully updated!");
      navigate(`/profile/${user?.id}`);
    },
    onError: () => {
      toast.error(
        "Something went wrong while updating a post! Try again later"
      );
    },
  });

  return { editPost, isUpdating };
};
