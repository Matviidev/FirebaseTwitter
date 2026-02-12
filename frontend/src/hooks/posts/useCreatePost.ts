import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPost as createPostApi,
  uploadPostImage,
} from "../../services/postsService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const useCreatePost = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: createPost, isPending: isCreating } = useMutation({
    mutationFn: async ({
      title,
      content,
      photoFile,
    }: {
      title: string;
      content: string;
      photoFile?: File | null;
    }) => {
      const result = await createPostApi({ title, content });
      if (photoFile && result.data.id) {
        await uploadPostImage(result.data.id, photoFile);
        // Inject local URL for immediate display
        result.data.imageUrl = URL.createObjectURL(photoFile);
      }
      return result;
    },
    onSuccess: (result) => {
      // Seed the cache so PostPage shows the image immediately
      queryClient.setQueryData(["post", result.data.id], result.data);

      toast.success("Post was successfully created!");
      navigate(`/post/${result.data.id}`);
    },
    onError: () => {
      toast.error(
        "Something went wrong while creating a post! Try again later"
      );
    },
  });

  return { createPost, isCreating };
};
