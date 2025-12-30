import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import { login as loginApi } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: login, isPending } = useMutation({
    mutationFn: ({ email, password }) => loginApi({ email, password }),
    onSuccess: (res) => {
      toast.success("Login successful");
      console.log(res);
      queryClient.setQueryData(["user"], res.data?.user);
      navigate("/", { replace: true });
    },
    onError: (error) => {
      console.error(error);
      toast.error(error.message);
    },
  });

  return { login, isPending };
}
