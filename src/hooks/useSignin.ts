import { signinApi } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";



export default function useSignin() {
  const { isPending, mutate: signin } = useMutation({
    mutationFn: signinApi,
    onSuccess: (data) => {
      
      toast.success(data?.message)
    },
    onError: (err) => {
      console.log(err, "eeeeeeeeeeeeee");
    },
  });
  return {
    isPending,
    signin,
  };
}
