import * as Yup from "yup";
import type { AddressInput } from "@/types";

export const addressSchema = Yup.object({
  name: Yup.string().trim().min(2, "Name is too short").required("Full name is required"),
  phone: Yup.string()
    .trim()
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
  email: Yup.string().trim().email("Enter a valid email").optional(),
  pincode: Yup.string()
    .trim()
    .matches(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code")
    .required("PIN code is required"),
  city: Yup.string().trim().required("City is required"),
  state: Yup.string().trim().required("State is required"),
  address: Yup.string().trim().min(8, "Add house no., street and area").required("Address is required"),
  landmark: Yup.string().trim().optional(),
  type: Yup.mixed<AddressInput["type"]>().oneOf(["Home", "Work", "Other"]).required(),
  isDefault: Yup.boolean().optional(),
});

export const checkoutAddressSchema = addressSchema.shape({
  email: Yup.string().trim().email("Enter a valid email").required("Email is required for order updates"),
});

export const emptyAddress: AddressInput = {
  name: "",
  phone: "",
  email: "",
  pincode: "",
  city: "",
  state: "",
  address: "",
  landmark: "",
  type: "Home",
  isDefault: false,
};

export const upiSchema = Yup.object({
  upiId: Yup.string()
    .trim()
    .matches(/^[\w.-]{2,}@[a-zA-Z]{2,}$/, "Enter a valid UPI ID, e.g. name@okaxis")
    .required("UPI ID is required"),
});

export const cardSchema = Yup.object({
  number: Yup.string()
    .transform((value: string) => value.replace(/\s/g, ""))
    .matches(/^\d{16}$/, "Enter the 16-digit card number")
    .required("Card number is required"),
  name: Yup.string().trim().min(2, "Enter the name on card").required("Name on card is required"),
  expiry: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY")
    .required("Expiry is required"),
  cvv: Yup.string().matches(/^\d{3,4}$/, "3 or 4 digits").required("CVV is required"),
});

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman & Nicobar Islands", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu", "Lakshadweep",
];
