import Link from "next/link";
import Image from "next/image";
import {
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import logo from "../../assets/cima_logo.png";
import magicalKenya from "../../assets/partners/magical-kenya.png";
import tanzaniaUnforgettable from "../../assets/partners/tanzania-unforgettable.png";
import { SOCIAL_LINKS } from "../../data/company";
import TripAdvisorIcon from "../ui/TripAdvisorIcon";
import WhatsAppIcon from "../ui/WhatsAppIcon";

const PARTNER_LOGOS = [
  { name: "Magical Kenya", href: "https://magicalkenya.com", src: magicalKenya },
  { name: "Tanzania, Unforgettable", href: "https://www.tanzaniatourism.go.tz", src: tanzaniaUnforgettable },
];

export default function Footer() {
  return (
    <footer className="relative bg-midnight-black text-sand-cream overflow-hidden">
      {/* CTA row (hidden on the home page, which ends on its own sunrise CTA) */}
      <div className="ft-cta max-w-screen-2xl mx-auto px-6 lg:px-12 pt-20 md:pt-28">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 items-end pb-16 border-b border-sand-cream/10">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-script text-2xl md:text-3xl text-sunrise-yellow">Wild by Nature. Guided by Heart.</p>
            <p className="hz-display text-[clamp(2.4rem,5vw,5rem)] mt-3">Plan your safari</p>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <Link href="/safaris" className="btn-explore px-7 py-3.5 text-sm">
              Explore trips
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-plan px-7 py-3.5 text-sm text-sand-cream">
              Plan a custom trip
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-6">
              <Image
                src={logo}
                alt="Cima Brava Adventures"
                className="h-16 md:h-20 lg:h-24 w-auto"
              />
            </Link>
            <p className="text-sand-cream/75 text-sm leading-relaxed mb-8 max-w-sm">
              Curating East African safari expeditions that connect travelers
              with the untamed wilderness, golden savannahs, and rich heritage
              of Kenya and Tanzania.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-sand-cream/20 text-sand-cream/85 flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow hover:text-midnight-black transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-sand-cream/20 text-sand-cream/85 flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow hover:text-midnight-black transition-colors duration-300"
                aria-label="TikTok"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.7a8.16 8.16 0 004.76 1.52V6.77a4.83 4.83 0 01-1-.08z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-sand-cream/20 text-sand-cream/85 flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow hover:text-midnight-black transition-colors duration-300"
                aria-label="Find us on TripAdvisor"
                title="Find us on TripAdvisor"
              >
                <TripAdvisorIcon size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-sand-cream/20 text-sand-cream/85 flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow hover:text-midnight-black transition-colors duration-300"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
              <a
                href="mailto:cimabravaadventures@gmail.com"
                className="w-11 h-11 rounded-full border border-sand-cream/20 text-sand-cream/85 flex items-center justify-center hover:bg-sunrise-yellow hover:border-sunrise-yellow hover:text-midnight-black transition-colors duration-300"
                aria-label="Email Cima Brava Adventures"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Safari Links */}
          <div className="lg:col-span-2">
            <p className="hz-eyebrow mb-6 text-sand-cream/50">
              Safaris
            </p>
            <ul className="space-y-3">
              {[
                { label: "Kenya Safaris", to: "/safaris/kenya" },
                { label: "Tanzania Safaris", to: "/safaris/tanzania" },
                { label: "Kenya & Tanzania", to: "/safaris/combined" },
                { label: "Nairobi Half-Day Tour", to: "/safari/half-day-nairobi-tour" },
                { label: "All Packages", to: "/safaris" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    href={link.to}
                    className="text-sm text-sand-cream/75 hover:text-sunrise-yellow transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 text-sunrise-yellow/80 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2">
            <p className="hz-eyebrow mb-6 text-sand-cream/50">
              Destinations
            </p>
            <ul className="space-y-3">
              {[
                { label: "Kenya Guide", to: "/kenya" },
                { label: "Tanzania Guide", to: "/tanzania" },
                { label: "Masai Mara", to: "/destinations/masai-mara" },
                { label: "Serengeti", to: "/destinations/serengeti" },
                { label: "Ngorongoro", to: "/destinations/ngorongoro" },
                { label: "Amboseli", to: "/destinations/amboseli" },
                { label: "Lake Nakuru", to: "/destinations/lake-nakuru" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    href={link.to}
                    className="text-sm text-sand-cream/75 hover:text-sunrise-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <p className="hz-eyebrow mb-6 text-sand-cream/50">
              Company
            </p>
            <ul className="space-y-3">
              {[
                { label: "About Us", to: "/about" },
                { label: "Company Profile", to: "/company-profile" },
                { label: "Gallery", to: "/gallery" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    href={link.to}
                    className="text-sm text-sand-cream/75 hover:text-sunrise-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SOCIAL_LINKS.tripadvisor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sand-cream/75 hover:text-sunrise-yellow transition-colors"
                >
                  Find us on TripAdvisor
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <p className="hz-eyebrow mb-6 text-sand-cream/50">
              Get in Touch
            </p>
            <ul className="space-y-4 text-sm text-sand-cream/80">
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 flex-shrink-0 text-sunrise-yellow/80" />
                <a
                  href="tel:+254112346049"
                  className="hover:text-sunrise-yellow transition-colors"
                >
                  +254 112 346 049
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-sunrise-yellow/80" />
                <a
                  href="mailto:cimabravaadventures@gmail.com"
                  className="hover:text-sunrise-yellow transition-colors break-all"
                >
                  cimabravaadventures@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-sunrise-yellow/80" />
                <span>City Market, Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Destination marks */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 pb-12 print:hidden">
        <div className="border-t border-sand-cream/10 pt-10 flex flex-col items-center gap-6">
          <p className="hz-eyebrow text-sand-cream/50">
            Destinations we proudly showcase
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {PARTNER_LOGOS.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={p.name}
                  className="flex h-20 md:h-24 items-center justify-center rounded-md bg-sand-cream px-6 hover:-translate-y-0.5 transition-transform duration-300"
                >
                  <Image
                    src={p.src}
                    alt={p.name}
                    className="h-11 md:h-14 w-auto object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Wordmark on the horizon */}
      <p aria-hidden="true" className="hz-display select-none text-center whitespace-nowrap text-[15.5vw] leading-[0.78] text-sand-cream/[0.06] -mb-[2.2vw] print:hidden">
        Cima Brava
      </p>

      {/* Bottom Bar */}
      <div className="relative border-t border-sand-cream/10 bg-midnight-black">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-sand-cream/60">
            &copy; {new Date().getFullYear()} Cima Brava Adventures. All rights
            reserved.
          </p>
          <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 pb-7 flex justify-center print:hidden">
            <a
              href="https://bynd.co.ke/labs"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.24em] text-sand-cream/60 hover:text-sand-cream/85 transition-colors"
            >
              <span>Built by</span>
              <span className="font-bold text-[#CCFF00] px-1.5 py-0.5 -mx-0.5 ">
                BYND/LABS
              </span>
            </a>
          </div>
          <div className="flex gap-6 text-xs text-sand-cream/60">
            <Link href="/sitemap" className="hover:text-sunrise-yellow transition-colors">
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-sunrise-yellow transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-sunrise-yellow transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
