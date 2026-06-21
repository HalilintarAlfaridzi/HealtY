import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
import { serviceCities, whatsappTemplates } from "../../data/siteData";
import WhatsAppButton from "../common/WhatsAppButton";

function Footer() {
  return (
    <footer className="bg-[#2F8F5B] text-[#FAF7F0]">
      <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div className="space-y-5">
          <div>
            <div className="font-serif text-4xl font-semibold">HealtY</div>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#E6DDC7]">
              Delicious healthy meals for daily routines and school lunch, prepared with
              balance, freshness, and care.
            </p>
          </div>
          <WhatsAppButton
            message={whatsappTemplates.general}
            text="Start Healthy Meal Plan"
            variant="accent"
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-[#C9A227]">
            Quick Links
          </h3>
          <div className="grid gap-3">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                className="inline-flex items-center gap-2 text-sm text-[#FAF7F0] transition hover:text-[#C9A227]"
                to={link.href}
              >
                <ArrowRight size={16} />
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-[#C9A227]">
            Packages
          </h3>
          <div className="grid gap-3 text-sm text-[#FAF7F0]">
            <Link className="transition hover:text-[#C9A227]" to="/packages">
              Basic Package
            </Link>
            <Link className="transition hover:text-[#C9A227]" to="/packages">
              Premium Package
            </Link>
            <Link className="transition hover:text-[#C9A227]" to="/pricing">
              Monthly Plans
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-[#C9A227]">
            Service Areas
          </h3>
          <div className="grid gap-2 text-sm text-[#E6DDC7]">
            {serviceCities.map((city) => (
              <div className="inline-flex items-center gap-2" key={city}>
                <MapPin size={15} />
                <span>{city}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="container-shell flex flex-col gap-2 py-5 text-sm text-[#E6DDC7] md:flex-row md:items-center md:justify-between">
          <span>Copyright 2026 HealtY. Premium healthy catering.</span>
          <span>Orders are handled through WhatsApp only.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
