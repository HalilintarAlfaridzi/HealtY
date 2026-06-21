import { MessageCircleMore } from "lucide-react";
import Button from "./Button";
import { createWhatsAppLink } from "../../helpers/whatsapp";
import { whatsappPhoneNumber } from "../../data/siteData";

function WhatsAppButton({ text, message, variant = "primary", className = "" }) {
  return (
    <Button
      className={className}
      href={createWhatsAppLink(whatsappPhoneNumber, message)}
      icon={MessageCircleMore}
      variant={variant}
    >
      {text}
    </Button>
  );
}

export default WhatsAppButton;
