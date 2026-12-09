import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { SOLUTIONS } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { T } from "../i18n/translations";

export default function Solutions() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  return (
    <div style={{ fontFamily: ff }}>
      <div className="pt-32 pb-16 px-6 bg-[#07080d]">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.sol.badge}</span>
          <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 tracking-tight leading-[1.0]">
            {t.sol.h1a}<br />{t.sol.h1b}
          </h1>
          <p className="text-white/42 mt-5 max-w-2xl text-[16px] leading-relaxed">{t.sol.sub}</p>
        </div>
      </div>

      <section className="bg-[#07080d] px-6 pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-5">
            {SOLUTIONS.map(({ n, Icon, tags }, idx) => {
              const item = t.sol.items[idx];
              return (
                <div key={n} className="bg-[#0a0c16] border border-white/[0.06] rounded-2xl p-8 hover:border-[#7600E0]/30 transition-all group">
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-[44px] font-black leading-none" style={{ color: "rgba(118,0,224,0.18)" }}>{n}</span>
                    <div className="w-11 h-11 bg-[#7600E0]/10 rounded-xl flex items-center justify-center group-hover:bg-[#7600E0]/18 transition-colors flex-shrink-0">
                      <Icon size={19} className="text-[#B060FF]" />
                    </div>
                  </div>
                  <h2 className="text-white font-bold text-xl leading-snug mb-3">{item.title}</h2>
                  <p className="text-white/55 text-[15px] leading-relaxed mb-3">{item.desc}</p>
                  <p className="text-white/35 text-sm leading-relaxed mb-5">{item.detail}</p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(tag => <span key={tag} className="text-[12px] text-white/35 border border-white/[0.08] px-3 py-1 rounded-full font-medium">{tag}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#04050a] border-t border-white/[0.04] py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-4">{t.sol.ctaH2}</h2>
          <p className="text-white/40 text-[15px] mb-8">{t.sol.ctaSub}</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold rounded-xl transition-all hover:-translate-y-0.5">
            {t.sol.ctaBtn} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
