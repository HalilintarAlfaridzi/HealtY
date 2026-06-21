import { X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
import { whatsappTemplates } from "../../data/siteData";
import WhatsAppButton from "../common/WhatsAppButton";

function MobileNavbar({ open, onClose }) {
  if (!open) {
    return null;
  }

  return (
    <div className="border-t border-[#E5E0D6] bg-[#FAF7F0] md:hidden">
      <div className="container-shell py-4">
        <div className="mb-5 flex items-center justify-end">
          <button
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E5E0D6] text-[#1F5E3B]"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              className={({ isActive }) =>
                `rounded-md px-4 py-3 text-sm font-medium ${
                  isActive ? "bg-[#2F8F5B] text-[#FAF7F0]" : "bg-white text-[#1E1E1E]"
                }`
              }
              onClick={onClose}
              to={link.href}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <WhatsAppButton
          className="mt-5 w-full"
          message={whatsappTemplates.general}
          text="Order via WhatsApp"
        />
      </div>
    </div>
  );
}

export default MobileNavbar;
