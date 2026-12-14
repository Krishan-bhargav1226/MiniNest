import * as Yup from "yup";

export const contactSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name is too short").required("Your name is required"),
  email: Yup.string().trim().email("Enter a valid email").required("Email is required"),
  topic: Yup.string().required("Pick a topic"),
  orderId: Yup.string().trim().optional(),
  message: Yup.string().trim().min(10, "Tell us a little more").max(1000, "Keep it under 1000 characters").required("Message is required"),
});
export type ContactValues = Yup.InferType<typeof contactSchema>;

export const profileSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name is too short").max(60, "Name is too long").required("Name is required"),
  phone: Yup.string()
    .trim()
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
  birthday: Yup.string().optional(),
});
export type ProfileValues = Yup.InferType<typeof profileSchema>;

export const newsletterSchema = Yup.object({
  email: Yup.string().trim().email("Enter a valid email").required("Enter your email"),
});
