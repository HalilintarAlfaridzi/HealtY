import { Menu } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
import { whatsappTemplates } from "../../data/siteData";
import WhatsAppButton from "../common/WhatsAppButton";
import MobileNavbar from "./MobileNavbar";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E0D6] bg-[#FAF7F0]/95 backdrop-blur">
      <div className="container-shell flex min-h-16 items-center justify-between gap-5">
        <NavLink className="flex items-center gap-3" to="/">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#2F8F5B] font-serif text-xl font-semibold text-[#FAF7F0]">
            H
          </span>
          <div className="space-y-0.5">
            <div className="font-serif text-2xl font-semibold text-[#1F5E3B]">HealtY</div>
            <div className="hidden text-xs font-medium text-[#6B6B6B] sm:block">
              Premium Healthy Catering
            </div>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive ? "bg-[#2F8F5B] text-[#FAF7F0]" : "text-[#1E1E1E] hover:bg-[#EAF6EE]"
                }`
              }
              to={link.href}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden xl:block">
          <WhatsAppButton message={whatsappTemplates.general} text="Order via WhatsApp" />
        </div>

        <button
          aria-label="Open menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E5E0D6] text-[#1F5E3B] xl:hidden"
          onClick={() => setMobileOpen((current) => !current)}
          type="button"
        >
          <Menu size={18} />
        </button>
      </div>
      <MobileNavbar onClose={() => setMobileOpen(false)} open={mobileOpen} />
    </header>
  );
}

export default Navbar;
