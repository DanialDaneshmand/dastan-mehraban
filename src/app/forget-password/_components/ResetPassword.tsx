import { ResetForm } from "@/types/aidPanelFormTypes";
import CreateForm from "@/ui/CreateForm";
import FormBtn from "@/ui/FormBtn";
import FormLogo from "@/ui/FormLogo";
import SeperatorLine from "@/ui/SeperatorLine";
import TextField from "@/ui/TextFeild";
import { yupResolver } from "@hookform/resolvers/yup";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { GoLock } from "react-icons/go";
import { HiOutlineEnvelope } from "react-icons/hi2";
import * as yup from "yup";

export const schema = yup
  .object({
    password: yup
      .string()
      .required("رمز عبور الزامی است")
      .min(6, "رمز عبور حداقل باید 6 کاراکتر باشد"),
  })
  .required();

export default function ResetPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<ResetForm>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });
  const onSubmit: SubmitHandler<ResetForm> = async (data) => {
    console.log("reset form", data);
  };
  return (
    <div className=" w-full p-4 flex  justify-center h-screen bg-linear-to-b from-[#535353] to-[#434343]">
      <div className="w-md ">
        <FormLogo />
        <div className="w-full px-6 bg-[#f0f2f5]  rounded-2xl py-8">
          <CreateForm
            isBack
            onSubmit={handleSubmit(onSubmit)}
            title="تغییر رمز عبور"
          >
            <TextField
              errors={errors}
              label=" رمز عبور"
              name="password"
              register={register}
              placeholder="رمز عبور جدید را وارد کنید"
              Icon={GoLock}
              isPassword
            />
            <FormBtn btnTitle="تغییر رمز عبور" Icon={HiOutlineEnvelope} />
            <SeperatorLine />
            <div className="flex w-full justify-center text-sm text-[#414A53]">
              <span>می خواهید با رمز عبور وارد شوید ؟</span>
              <span className="font-bold mr-1">
                <Link href="/">وارد شوید</Link>
              </span>
            </div>
          </CreateForm>
        </div>
      </div>
    </div>
  );
}
