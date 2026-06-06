import http from "./httpService";

type FormDataSignin = {
  username: string;
  password: string;
};

type PhoneNumber = {
  mobile: string;
};

type VerifyOTP = {
  mobile: string;
  code: number;
};

type ResetPassword={
    reset_token: string,
    password:string,
  }

export async function signinApi(data: FormDataSignin) {
  return http.post("/auth/signin", data).then(({data})=>data);
}

export async function sendPhoneNumberApi(data: PhoneNumber) {
  return http.post("/auth/forgot-password", data).then(({ data }) => data.data);
}

export async function verifyOTPApi(data: VerifyOTP) {
  return http.post("/auth/verify-otp", {
    mobile: "09178787194",
    code: 4583,
  });
}

export async function resetPasswordApi(data: ResetPassword) {
  return http.post("/auth/reset-password", {
    reset_token: "jrEL075byk93gnUOpwXhV2LWHrj89Exw",
    password: "!@#$%^&*",
  });
}
