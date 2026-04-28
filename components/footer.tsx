import Link from "next/link";
import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  shop: [
    { name: "Baby Bodys", href: "#" },
    { name: "Schwangerschaft", href: "#" },
    { name: "Ostern", href: "#" },
    { name: "Geschenke", href: "#" },
    { name: "Personalisiert", href: "#" },
  ],
  service: [
    { name: "Versand & Lieferung", href: "#" },
    { name: "Rückgabe & Umtausch", href: "#" },
    { name: "Zahlungsarten", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Kontakt", href: "#" },
  ],
  company: [
    { name: "Über uns", href: "#" },
    { name: "Nachhaltigkeit", href: "#" },
    { name: "Handmade in Germany", href: "#" },
    { name: "Presse", href: "#" },
  ],
  legal: [
    { name: "Impressum", href: "#" },
    { name: "Datenschutz", href: "#" },
    { name: "AGB", href: "#" },
    { name: "Widerrufsbelehrung", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      {/* Newsletter Section */}
      <div className="border-b border-stone-800">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
              Bleib auf dem Laufenden
            </h3>
            <p className="text-stone-400 mb-6">
              Abonniere unseren Newsletter und erhalte 10% Rabatt auf deine erste Bestellung
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Deine E-Mail-Adresse"
                className="flex-1 px-4 py-3 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder:text-stone-500 focus:outline-none focus:border-orange-400"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-orange-400 to-rose-400 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
              >
                Anmelden
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-rose-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="font-bold text-xl text-white">
                FamilyShop-24
              </span>
            </Link>
            <p className="text-stone-400 text-sm mb-6 max-w-xs">
              Handgefertigte, personalisierte Produkte für die schönsten Momente im Leben. Made with love in Germany.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-stone-700 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-stone-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:info@familyshop-24.de"
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-stone-700 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Service</h4>
            <ul className="space-y-2">
              {footerLinks.service.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Unternehmen</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-500">
            <p>
              © {new Date().getFullYear()} FamilyShop-24. Alle Rechte vorbehalten.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="hover:text-white transition-colors">
                Impressum
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Datenschutz
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                AGB
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
