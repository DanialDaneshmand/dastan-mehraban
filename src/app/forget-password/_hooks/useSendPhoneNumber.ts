import { sendPhoneNumberApi } from "@/services/authServices";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function useSendPhoneNumber() {
  const { isPending: isSendingPhoneNumber, mutate: sendPhoneNumber } =
    useMutation({
      mutationFn: sendPhoneNumberApi,
      onSuccess: (data) => {
        toast.success(data?.message);
      },
      onError: (err) => {
        console.log(err, "eeeeeeeeeeeeee");
      },
    });
  return {
    isSendingPhoneNumber,
    sendPhoneNumber,
  };
}
