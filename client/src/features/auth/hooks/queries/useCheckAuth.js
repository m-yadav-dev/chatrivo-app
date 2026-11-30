import { useQuery } from "@tanstack/react-query";
import { checkAuthApi } from "../../api/api.auth";
import { authKeys } from "./queryKeys";

const useCheckAuth = () => {
  return useQuery({
    queryFn: checkAuthApi,
    queryKey: authKeys.check(),
  });
};

export default useCheckAuth;
