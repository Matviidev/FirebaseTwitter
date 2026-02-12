import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPostById } from "../../services/postsService";

export const usePost = () => {
  const { postId: postIdParam } = useParams();

  const postId = postIdParam || "";

  const {
    data: post,
    isFetching,
    error,
  } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostById(postId),
    enabled: Boolean(postId),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  return { post, isFetching, error };
};
