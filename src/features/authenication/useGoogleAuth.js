import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import { googleAuth as googleAuthApi } from "../../services/authService";

export function useGoogleAuth() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: googleAuth, isPending } = useMutation({
    mutationFn: () => googleAuthApi(),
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

  return { googleAuth, isPending };
}
