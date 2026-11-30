import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";
import { loginApi } from "../../api/api.auth";
import { authKeys } from "../queries/queryKeys";

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginApi,
    retry: false,
    // Discard login variables once the form's mutation observer unmounts.
    gcTime: 0,
    onSuccess: async (user) => {
      // An older auth check must not overwrite the newly authenticated user.
      await queryClient.cancelQueries({ queryKey: authKeys.check(), exact: true });
      queryClient.setQueryData(authKeys.check(), user);
      useAuthStore.setState({ authUser: user });
      useAuthStore.getState().connectSocket();
      toast.success("Logged in successfully!");
    },
  });
};
