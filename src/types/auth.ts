// types/auth.ts
export type PhoneNumberState = "" | { phoneNumber: string };

export interface SendOTPFormProps {
  setPhoneNumber: React.Dispatch<React.SetStateAction<PhoneNumberState>>;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

export interface CheckOTPFormProps {
  setStep: React.Dispatch<React.SetStateAction<number>>;
  phoneNumber: PhoneNumberState;
  onResendOTP?: () => void; // اختیاری
}