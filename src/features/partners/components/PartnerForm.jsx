import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { Send } from "lucide-react";
import { partnerSchema } from "../schemas/partnerSchema";
import { addPartnerRequest } from "../partnersSlice";

export default function PartnerForm() {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(partnerSchema) });

  const onSubmit = (data) => {
    dispatch(addPartnerRequest(data));
    reset();
    window.alert("განაცხადი წარმატებით გაიგზავნა! ჩვენი გუნდი მალე დაგიკავშირდება.");
  };

  return (
    <form className="partner-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-row">
        <label>კომპანიის / ობიექტის სახელი<input {...register("company")} placeholder="მაგ. კაფე, სასტუმრო..." />{errors.company && <small className="field-error">{errors.company.message}</small>}</label>
        <label>საკონტაქტო პირი<input {...register("contactName")} placeholder="სახელი და გვარი" />{errors.contactName && <small className="field-error">{errors.contactName.message}</small>}</label>
      </div>
      <label>ელფოსტა<input type="email" {...register("email")} placeholder="name@company.ge" />{errors.email && <small className="field-error">{errors.email.message}</small>}</label>
      <label>შეტყობინება<textarea rows="6" {...register("message")} placeholder="მოგვიყევი შენი ობიექტისა და თანამშრომლობის იდეის შესახებ..." />{errors.message && <small className="field-error">{errors.message.message}</small>}</label>
      <button className="button" type="submit" disabled={isSubmitting}>განაცხადის გაგზავნა <Send size={17} /></button>
      <p className="form-note">დამატებითი ინფორმაციისთვის მოგვწერე: <a href="mailto:hello@hextech.ge">hello@hextech.ge</a></p>
    </form>
  );
}
