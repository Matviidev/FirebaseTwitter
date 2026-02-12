import { useQuery } from "@tanstack/react-query";
import { getMe } from "../services/userService";

export const useMe = () => {
  return useQuery({
    queryKey: ["users", "me"],
    queryFn: getMe,
  });
};
