"use client";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import FormLogo from "@/ui/FormLogo";
import { SubmitHandler, useForm } from "react-hook-form";
import { FormDataSignin } from "@/types/aidPanelFormTypes";
import TextField from "@/ui/TextFeild";
import { GoLock } from "react-icons/go";
import { HiOutlineEnvelope } from "react-icons/hi2";
import CreateForm from "@/ui/CreateForm";
import SeperatorLine from "@/ui/SeperatorLine";
import Link from "next/link";
import FormBtn from "@/ui/FormBtn";
import { FiUser } from "react-icons/fi";
import useSignin from "@/hooks/useSignin";
import { useRouter } from "next/navigation";

export const schema = yup
  .object({
    username: yup.string().required("نام کاربری الزامی است"),
    password: yup
      .string()
      .required("رمز عبور الزامی است")
      .min(6, "رمز عبور حداقل باید 6 کاراکتر باشد"),
  })
  .required();

function page() {
  const { isPending, signin } = useSignin();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<FormDataSignin>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<FormDataSignin> = async (data) => {
    // const res = await signinApi(data);
    // toast.success(res?.message)
    console.log(data);

    signin(data, {
      onSuccess: () => {
        router.push("/");
      },
    });
  };

  return (
    <div className=" w-full p-4 flex  justify-center h-screen bg-linear-to-b from-[#535353] to-[#434343]">
      <div className="w-md ">
        <FormLogo />
        <div className="w-full px-6 bg-[#f0f2f5]  rounded-2xl py-8">
          <CreateForm
            onSubmit={handleSubmit(onSubmit)}
            title="ورود به حساب کاربری"
          >
            <TextField
              errors={errors}
              label="نام کاربری"
              name="username"
              register={register}
              placeholder="نام کاربری خود را وارد کنید"
              Icon={FiUser}
            />
            <TextField
              errors={errors}
              label="رمز عبور"
              name="password"
              register={register}
              placeholder="رمز عبور خود را وارد کنید"
              Icon={GoLock}
              isPassword
            />
            {/* <div className="flex items-center my-2">
              <input
                type="checkbox"
                className="peer w-5 h-5 appearance-none border border-gray-200 rounded-sm checked:border-blue-600 checked:bg-blue-600"
              />
              <label htmlFor="" className="mr-2 text-[#414A53]">
                مرا به خاطر بسپار
              </label>
            </div> */}
            <FormBtn isLoading={isPending} btnTitle="ورود" />
          </CreateForm>
          {/* <SeperatorLine title="یا ورود با" /> */}
          {/* <Link href="/">
            <button className="cursor-pointer text-center w-full py-2 rounded-lg my-2 font-bold border border-gray-200 text-[#414A53]">
              کد یکبار مصرف
            </button>
          </Link>
          <SeperatorLine /> */}
          {/* <div className="flex w-full justify-center text-sm text-[#414A53]">
            <span>حساب کاربری ندارید؟</span>
            <span className="font-bold mr-1">
              <Link href="/">ثبت نام کنید</Link>
            </span>
          </div> */}

          <SeperatorLine />
          <div className="flex w-full justify-center text-sm text-[#414A53]">
            <Link href="/forget-password">
              <span>رمز عبور خود را فراموش کردید؟</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
