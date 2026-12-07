import * as yup from "yup";

export const partnerSchema = yup.object({
  company: yup.string().trim().required("შეიყვანე კომპანიის ან ობიექტის სახელი").min(2, "მინიმუმ 2 სიმბოლო"),
  contactName: yup.string().trim().required("შეიყვანე საკონტაქტო პირის სახელი").min(2, "მინიმუმ 2 სიმბოლო"),
  email: yup.string().trim().email("შეიყვანე სწორი ელფოსტა").required("ელფოსტა აუცილებელია"),
  message: yup.string().trim().required("დაწერე შეტყობინება").min(10, "შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს"),
});
