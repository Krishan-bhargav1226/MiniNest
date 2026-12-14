import * as Yup from "yup";

const email = Yup.string().trim().email("Enter a valid email").required("Email is required");
const phone = Yup.string()
  .trim()
  .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number")
  .required("Mobile number is required");
const password = Yup.string()
  .min(8, "Use at least 8 characters")
  .matches(/[A-Za-z]/, "Add at least one letter")
  .matches(/\d/, "Add at least one number")
  .required("Password is required");

export const loginSchema = Yup.object({
  email,
  password: Yup.string().required("Password is required"),
  rememberMe: Yup.boolean().default(false),
});
export type LoginValues = Yup.InferType<typeof loginSchema>;
export const loginInitialValues: LoginValues = { email: "", password: "", rememberMe: false };

export const registerSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name is too short").max(60, "Name is too long").required("Your name is required"),
  email,
  phone,
  password,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords don't match")
    .required("Please confirm your password"),
  acceptTerms: Yup.boolean().oneOf([true], "Please accept the terms to continue").required(),
});
export type RegisterValues = Yup.InferType<typeof registerSchema>;
export const registerInitialValues: RegisterValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

export const forgotSchema = Yup.object({ email });
export type ForgotValues = Yup.InferType<typeof forgotSchema>;

export const otpSchema = Yup.object({
  otp: Yup.string().matches(/^\d{6}$/, "Enter the 6-digit code").required("Enter the 6-digit code"),
});
export type OtpValues = Yup.InferType<typeof otpSchema>;

export const resetSchema = Yup.object({
  password,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords don't match")
    .required("Please confirm your password"),
});
export type ResetValues = Yup.InferType<typeof resetSchema>;

export const changePasswordSchema = Yup.object({
  currentPassword: Yup.string().required("Enter your current password"),
  password: password.notOneOf([Yup.ref("currentPassword")], "New password must be different"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords don't match")
    .required("Please confirm your new password"),
});
export type ChangePasswordValues = Yup.InferType<typeof changePasswordSchema>;
