"use client";

import CreateForm from "@/ui/CreateForm";
import FormLogo from "@/ui/FormLogo";
import TextField from "@/ui/TextFeild";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { FormSendOTP } from "@/types/aidPanelFormTypes";
import { FiPhone, FiSmartphone } from "react-icons/fi";
import FormBtn from "@/ui/FormBtn";
import { HiOutlineEnvelope } from "react-icons/hi2";
import Link from "next/link";
import SeperatorLine from "@/ui/SeperatorLine";
import React from "react";
import useSendPhoneNumber from "../_hooks/useSendPhoneNumber";

type SendOTPFormType = {
  setPhoneNumber: React.Dispatch<React.SetStateAction<"" | { mobile: string }>>;
  setStep: React.Dispatch<React.SetStateAction<number>>;
};

const schema = yup
  .object({
    mobile: yup.string().required(" شماره موبایل الزامی است"),
  })
  .required();

export default function SendOTPForm({
  setPhoneNumber,
  setStep,
}: SendOTPFormType) {
  const { isSendingPhoneNumber, sendPhoneNumber } = useSendPhoneNumber();
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<FormSendOTP>({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<FormSendOTP> = async (data) => {
    setPhoneNumber(data);
    setStep(2);
    // const res=await sendPhoneNumberApi(data)
    // toast.success(res.message)
    sendPhoneNumber(data);
  };
  return (
    <div className=" w-full p-4 flex  justify-center h-screen bg-linear-to-b from-[#535353] to-[#434343]">
      <div className="w-md ">
        <FormLogo />
        <div className="w-full px-6 bg-[#f0f2f5]  rounded-2xl py-8">
          <CreateForm
            isBack
            onSubmit={handleSubmit(onSubmit)}
            title="ورود با کد یکبار مصرف"
          >
            <div className="flex my-8 items-center border border-gray-200 px-2 rounded-lg py-3 gap-x-1">
              <span>
                <FiSmartphone className="text-[#F8AC3F]" />
              </span>
              <span className="text-sm text-[#414A53]">
                کد یکبار مصرف به شماره موبایل شما ارسال خواهد شد.
              </span>
            </div>
            <TextField
              errors={errors}
              label="شماره موبایل"
              name="mobile"
              register={register}
              placeholder=" شماره موبایل خود را وارد کنید"
              Icon={FiPhone}
            />
            <FormBtn
              isLoading={isSendingPhoneNumber}
              btnTitle="ارسال کد"
              Icon={HiOutlineEnvelope}
            />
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
