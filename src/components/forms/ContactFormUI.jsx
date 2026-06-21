import { useMemo, useState } from "react";
import WhatsAppButton from "../common/WhatsAppButton";

const initialState = {
  name: "",
  city: "",
  packageInterest: "Basic Package",
  planType: "Monthly",
  message: "",
};

function ContactFormUI() {
  const [formState, setFormState] = useState(initialState);

  const whatsappMessage = useMemo(() => {
    const lines = [
      "Hello HealtY, I want to continue my order.",
      `Name: ${formState.name || "-"}`,
      `City: ${formState.city || "-"}`,
      `Package Interest: ${formState.packageInterest}`,
      `Plan Type: ${formState.planType}`,
      `Message: ${formState.message || "-"}`,
    ];

    return lines.join("\n");
  }, [formState]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  return (
    <div className="panel p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-[#1F5E3B]">
          <span>Full Name</span>
          <input
            className="min-h-12 rounded-md border border-[#E5E0D6] bg-white px-4 text-[#1E1E1E] outline-none transition focus:border-[#1F5E3B]"
            name="name"
            onChange={handleChange}
            placeholder="Your name"
            value={formState.name}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#1F5E3B]">
          <span>City</span>
          <input
            className="min-h-12 rounded-md border border-[#E5E0D6] bg-white px-4 text-[#1E1E1E] outline-none transition focus:border-[#1F5E3B]"
            name="city"
            onChange={handleChange}
            placeholder="Your city"
            value={formState.city}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#1F5E3B]">
          <span>Package Interest</span>
          <select
            className="min-h-12 rounded-md border border-[#E5E0D6] bg-white px-4 text-[#1E1E1E] outline-none transition focus:border-[#1F5E3B]"
            name="packageInterest"
            onChange={handleChange}
            value={formState.packageInterest}
          >
            <option>Basic Package</option>
            <option>Premium Package</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#1F5E3B]">
          <span>Plan Type</span>
          <select
            className="min-h-12 rounded-md border border-[#E5E0D6] bg-white px-4 text-[#1E1E1E] outline-none transition focus:border-[#1F5E3B]"
            name="planType"
            onChange={handleChange}
            value={formState.planType}
          >
            <option>Monthly</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#1F5E3B] md:col-span-2">
          <span>Message</span>
          <textarea
            className="min-h-36 rounded-md border border-[#E5E0D6] bg-white px-4 py-3 text-[#1E1E1E] outline-none transition focus:border-[#1F5E3B]"
            name="message"
            onChange={handleChange}
            placeholder="Tell HealtY what you need."
            value={formState.message}
          />
        </label>
      </div>
      <div className="mt-6 space-y-4">
        <WhatsAppButton className="w-full md:w-auto" message={whatsappMessage} text="Continue via WhatsApp" />
        <p className="text-sm leading-6 text-[#6B6B6B]">
          This form is for interface display only. Orders are handled through WhatsApp.
        </p>
      </div>
    </div>
  );
}

export default ContactFormUI;
