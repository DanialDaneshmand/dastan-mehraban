"use client";

import CreateForm from "@/ui/CreateForm";
import FormLogo from "@/ui/FormLogo";
import TextField from "@/ui/TextFeild";
import { toPersianNumbers } from "../../../utils/toPersianNumber";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import { FormSendOTP } from "@/types/aidPanelFormTypes";
import FormBtn from "@/ui/FormBtn";
import { HiOutlineEnvelope } from "react-icons/hi2";
import Link from "next/link";
import SeperatorLine from "@/ui/SeperatorLine";
import React, { useEffect, useState } from "react";
import { FaRegCircleCheck } from "react-icons/fa6";
import { LuCircleCheckBig } from "react-icons/lu";
import { InputOTPPattern } from "@/ui/OtpInput";
import { verifyOTPApi } from "@/services/authServices";

// تایپ درست برای CheckOTPForm
type CheckOTPFormType = {
  setStep: React.Dispatch<React.SetStateAction<number>>;
  phoneNumber: { mobile: string } | "";
  onResendOTP?: () => void; // تابع ارسال مجدد کد (اختیاری)
};

const RESEND_OTP = 120;

export default function CheckOTPForm({
  setStep,
  phoneNumber,
  onResendOTP, // اضافه کردن این prop
}: CheckOTPFormType) {
  const [time, setTime] = useState(RESEND_OTP);
  const [otp, setOtp] = useState("");

  useEffect(() => {
    if (time <= 0) return;

    const timer = setInterval(() => {
      setTime((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const minutes = Math.floor(time / 60);
  const seconds = String(time % 60).padStart(2, "0");

  const handleResendOTP = () => {
    if (onResendOTP) {
      onResendOTP();
      setTime(RESEND_OTP); // ریست تایمر
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(phoneNumber, otp);

    setStep(3);
    if (phoneNumber != "" && otp != "") {
      const res = await verifyOTPApi({
        mobile: phoneNumber.mobile,
        code: +otp,
      });
    }
  };

  return (
    <div className="w-full p-4 flex justify-center h-screen pb-10 bg-linear-to-b from-[#535353] to-[#434343]">
      <div className="w-md">
        <FormLogo />
        <div className="w-full px-6 bg-[#f0f2f5] rounded-2xl py-8">
          <CreateForm
            onSubmit={handleVerifyOTP}
            isBack
            title="تایید کد یکبار مصرف"
          >
            <div className="w-full mb-4 flex justify-center flex-col items-center">
              <p className="my-4">
                <LuCircleCheckBig className="text-4xl text-green-600" />
              </p>
              <p className="text-[#414A53] text-sm">
                کد تایید به شماره{" "}
                <span className="mx-1 font-bold">
                  {phoneNumber && toPersianNumbers(phoneNumber?.mobile)}
                </span>
                ارسال شد
              </p>
            </div>

            <div className="flex flex-col items-center">
              <p className="text-gray-600 mb-6">
                کد <span>{toPersianNumbers(6)}</span> رقمی را وارد کنید
              </p>

              <div dir="ltr">
                <InputOTPPattern otp={otp} setOtp={setOtp} />
              </div>
            </div>

            {time > 0 ? (
              <FormBtn btnTitle="تایید و ورود" Icon={FaRegCircleCheck} />
            ) : (
              <button
                type="button"
                onClick={handleResendOTP}
                className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
              >
                ارسال مجدد کد
              </button>
            )}

            <div className="w-full flex justify-center text-[#414A53] text-sm">
              <span>ارسال مجدد کد: </span>
              <span>
                {toPersianNumbers(minutes)}:{toPersianNumbers(seconds)} دقیقه
              </span>
            </div>

            <SeperatorLine />

            <div className="flex w-full justify-center text-sm text-[#414A53]">
              <span>می خواهید با رمز عبور وارد شوید؟</span>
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
