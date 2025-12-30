import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import { gitHubAuth as gitHubAuthApi } from "../../services/authService";

export function useGitHubAuth() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: gitHubAuth, isPending } = useMutation({
    mutationFn: () => gitHubAuthApi(),
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);
      toast.success("Login successful");
      navigate("/dashboard", { replace: true });
    },
    onError: (error) => {
      console.log(error);
      toast.error(error.message);
    },
  });

  return { gitHubAuth, isPending };
}
