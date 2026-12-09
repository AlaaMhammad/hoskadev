import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import { CASES } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { T } from "../i18n/translations";

export default function Realisations() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  return (
    <div style={{ fontFamily: ff }}>
      <div className="pt-32 pb-16 px-6 bg-[#07080d]">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.real.badge}</span>
          <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 tracking-tight leading-[1.0]">
            {t.real.h1a}<br />{t.real.h1b}
          </h1>
          <p className="text-white/42 mt-5 max-w-2xl text-[16px] leading-relaxed">{t.real.sub}</p>
        </div>
      </div>

      <section className="bg-[#07080d] px-6 pb-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CASES.map((c, i) => {
            const caseItem = t.real.cases[i];
            return (
              <div key={i} className="group bg-[#0a0c16] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/[0.12] hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="h-36 relative flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${c.c}16, ${c.c}05)` }}>
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full border" style={{ color: c.c, borderColor: `${c.c}45`, background: `${c.c}14` }}>{caseItem.type}</span>
                  </div>
                  <div className="w-14 h-14 rounded-2xl border" style={{ background: `${c.c}18`, borderColor: `${c.c}40` }} />
                  <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#0a0c16] to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-3.5 text-[13px] flex-1">
                    <div>
                      <span className="text-white/22 text-[10px] font-bold tracking-[0.14em] uppercase">{t.real.probLbl}</span>
                      <p className="text-white/55 mt-1 leading-relaxed">{caseItem.problem}</p>
                    </div>
                    <div>
                      <span className="text-white/22 text-[10px] font-bold tracking-[0.14em] uppercase">{t.real.solLbl}</span>
                      <p className="text-white/55 mt-1 leading-relaxed">{caseItem.solution}</p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.05]">
                      <div className="flex items-start gap-2">
                        <Check size={13} className="text-[#7600E0] flex-shrink-0 mt-0.5" />
                        <p className="text-white font-semibold text-[12px] leading-relaxed">{caseItem.result}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {c.tags.map(tag => <span key={tag} className="text-[10px] font-semibold text-white/28 border border-white/[0.06] px-2 py-0.5 rounded-full">{tag}</span>)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#04050a] border-t border-white/[0.04] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.real.processBadge}</span>
            <h2 className="text-4xl font-black text-white tracking-tight mt-3">{t.real.processH2}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {t.real.process.map((p, i) => (
              <div key={i} className="bg-[#07080d] border border-white/[0.06] rounded-2xl p-7 relative hover:border-white/[0.12] transition-colors">
                {i < t.real.process.length - 1 && <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-gradient-to-r from-white/15 to-transparent z-10" />}
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[36px] font-black leading-none" style={{ color: "rgba(118,0,224,0.18)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#7600E0]/25 to-transparent" />
                </div>
                <h3 className="text-white font-bold text-[18px] mb-3">{p.title}</h3>
                <p className="text-white/38 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold rounded-xl transition-all hover:-translate-y-0.5">
              {t.real.ctaBtn} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
