import { useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { ArrowRight, Menu, X, MapPin, Mail, Globe } from "lucide-react";
import { useScrolled } from "./hooks";
import logoImg from "../imports/Frame_34496.png";
import { LanguageProvider, useLanguage, type Lang } from "./i18n/LanguageContext";
import { T } from "./i18n/translations";

type NavKey = "home" | "solutions" | "expertise" | "realisations" | "about" | "contact";

const NAV_PATHS: Array<{ key: NavKey; path: string }> = [
  { key: "home", path: "/" },
  { key: "solutions", path: "/solutions" },
  { key: "expertise", path: "/expertise" },
  { key: "realisations", path: "/realisations" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
];

function LangSwitcher() {
  const { lang, setLang } = useLanguage();
  const opts: Array<{ l: Lang; label: string }> = [
    { l: "fr", label: "FR" },
    { l: "en", label: "EN" },
    { l: "ar", label: "ع" },
  ];
  return (
    <div className="flex items-center border border-white/[0.1] rounded-lg overflow-hidden">
      {opts.map(({ l, label }) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1.5 text-[12px] font-bold transition-colors ${
            lang === l
              ? "bg-[#7600E0] text-white"
              : "text-white/40 hover:text-white/70 hover:bg-white/[0.05]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";
  const navLabels: Record<NavKey, string> = {
    home: t.nav.home,
    solutions: t.nav.solutions,
    expertise: t.nav.expertise,
    realisations: t.nav.realisations,
    about: t.nav.about,
    contact: t.nav.contact,
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? "bg-[#07080d]/92 backdrop-blur-2xl border-b border-white/[0.055]" : ""
    }`} style={{ fontFamily: ff }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logoImg} alt="HOSKA DEV" className="w-8 h-8 rounded-lg object-cover" />
          <span className="text-white font-bold text-[15px] tracking-tight">{lang === "ar" ? "هوسكا ديف" : "HOSKA DEV"}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_PATHS.map(({ key, path }) => (
            <NavLink key={path} to={path} end={path === "/"}
              className={({ isActive }) =>
                `text-[13px] font-medium transition-colors ${isActive ? "text-white" : "text-white/45 hover:text-white/90"}`
              }>
              {navLabels[key]}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LangSwitcher />
          <Link to="/contact"
            className="flex items-center gap-1.5 px-4 py-2 bg-[#7600E0] hover:bg-[#6200C0] text-white text-[13px] font-semibold rounded-lg transition-all hover:-translate-y-px">
            {t.nav.cta} <ArrowRight size={13} />
          </Link>
        </div>

        <button onClick={() => setOpen(o => !o)} className="md:hidden text-white/60 hover:text-white transition-colors">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#07080d]/98 backdrop-blur-2xl border-b border-white/[0.06] px-6 py-5">
          {NAV_PATHS.map(({ key, path }) => (
            <NavLink key={path} to={path} end={path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 text-sm border-b border-white/[0.05] last:border-0 transition-colors ${isActive ? "text-white font-semibold" : "text-white/55 hover:text-white"}`
              }>
              {navLabels[key]}
            </NavLink>
          ))}
          <div className="mt-4 flex items-center justify-between gap-3">
            <LangSwitcher />
            <Link to="/contact" onClick={() => setOpen(false)}
              className="flex-1 py-3 bg-[#7600E0] text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
              {t.nav.cta} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";
  const navLabels: Record<NavKey, string> = {
    home: t.nav.home,
    solutions: t.nav.solutions,
    expertise: t.nav.expertise,
    realisations: t.nav.realisations,
    about: t.nav.about,
    contact: t.nav.contact,
  };

  return (
    <footer className="bg-[#04050a] border-t border-white/[0.05] pt-16 pb-8 px-6" style={{ fontFamily: ff }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1.6fr_1fr_1fr] gap-12 mb-14">
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <img src={logoImg} alt="HOSKA DEV" className="w-8 h-8 rounded-lg object-cover" />
              <span className="text-white font-bold text-[15px]">{lang === "ar" ? "هوسكا ديف" : "HOSKA DEV"}</span>
            </Link>
            <p className="text-white/25 text-sm leading-relaxed mb-6 max-w-[300px]">
              {t.footer.tagline}<br />{t.footer.desc}
            </p>
            <div className="space-y-2.5">
              {[
                { Icon: MapPin, text: "El Oued — Algérie" },
                { Icon: MapPin, text: "Bab Ezzouar — Alger, Algérie" },
                { Icon: Mail, text: "contact@hoskadev.com" },
                { Icon: Globe, text: "www.hoskadev.com" },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={11} className="text-white/20" />
                  <span className="text-white/30 text-[12px]">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white/50 text-[11px] font-bold tracking-[0.14em] uppercase mb-5">{t.footer.navLabel}</h4>
            <nav className="space-y-3">
              {NAV_PATHS.map(({ key, path }) => (
                <Link key={path} to={path} className="block text-white/30 hover:text-white/65 text-[13px] transition-colors">{navLabels[key]}</Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-white/50 text-[11px] font-bold tracking-[0.14em] uppercase mb-5">{t.footer.servicesLabel}</h4>
            <nav className="space-y-3">
              {t.footer.services.map((svc) => (
                <Link key={svc} to="/solutions" className="block text-white/30 hover:text-white/65 text-[13px] transition-colors">{svc}</Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-white/[0.05] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="text-white/18 text-[12px]">© 2025 HOSKA DEV. {t.footer.rights}</span>
          <span className="text-white/18 text-[12px]">www.hoskadev.com</span>
        </div>
      </div>
    </footer>
  );
}

function RootInner() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const ff = isAr ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-[#07080d] text-white antialiased"
      style={{ fontFamily: ff }}
    >
      <ScrollRestoration />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default function Root() {
  return (
    <LanguageProvider>
      <RootInner />
    </LanguageProvider>
  );
}
