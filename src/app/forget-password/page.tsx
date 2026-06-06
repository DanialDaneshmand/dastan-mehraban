"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import SendOTPForm from "./_components/SendOTPForm";
import CheckOTPForm from "./_components/CheckOTPForm";
import ResetPassword from "./_components/ResetPassword";
import { sendPhoneNumberApi } from "@/services/authServices";
import toast from "react-hot-toast";

// تایپ شماره تلفن
type PhoneNumberState = "" | { mobile: string };

function AuthPage() {
  const [phoneNumber, setPhoneNumber] = useState<PhoneNumberState>("");
  const [otp, setOtp] = useState<string>("");
  const [step, setStep] = useState<number>(1);
  const [refreshToken, setRefreshToken] = useState("");
  const router = useRouter();

  const handleResendOTP = async () => {
    if (phoneNumber !== "") {
      const res = await sendPhoneNumberApi(phoneNumber);
      toast.success(res.message);
    }
  };

  const renderSteps = () => {
    switch (step) {
      case 1:
        return (
          <SendOTPForm setPhoneNumber={setPhoneNumber} setStep={setStep} />
        );
      case 2:
        return (
          <CheckOTPForm
            setStep={setStep}
            phoneNumber={phoneNumber}
            onResendOTP={handleResendOTP}
          />
        );
      case 3:
        return <ResetPassword />;
      default:
        return null;
    }
  };

  return <div className="flex justify-center">{renderSteps()}</div>;
}

export default AuthPage;
