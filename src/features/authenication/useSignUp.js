import { useMutation, useQueryClient } from "@tanstack/react-query";

import { signup as signupApi } from "../../services/authService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useSignUp() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: signup, isPending } = useMutation({
    mutationFn: ({
      firstName,
      lastName,
      email,
      password,
      contactNumber,
      employeeId,
    }) =>
      signupApi({
        firstName,
        lastName,
        email,
        password,
        contactNumber,
        employeeId,
      }),
    onSuccess: (res) => {
      toast.success("User Created Successfully");
      queryClient.setQueryData(["user"], res.data.user);
      navigate("/");
    },
    onError: (error) => {
        console.error(error);
      toast.error(error.message);
    },
  });
  return { signup, isPending };
}
