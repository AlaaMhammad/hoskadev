import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { WHY } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { T } from "../i18n/translations";

const BAR_COLORS = ["#7600E0", "#B060FF", "#8C00FF", "#9400FF"];
const BAR_PCTS = [85, 72, 90, 65];

export default function About() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  return (
    <div style={{ fontFamily: ff }}>
      <div className="pt-32 pb-16 px-6 bg-[#07080d]">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.about.badge}</span>
          <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 tracking-tight leading-[1.0]">{t.about.h1}</h1>
          <p className="text-white/42 mt-5 max-w-2xl text-[16px] leading-relaxed">{t.about.sub}</p>
        </div>
      </div>

      <section className="bg-[#07080d] px-6 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-white/55 text-[16px] leading-relaxed mb-6">{t.about.p1}</p>
            <p className="text-white/38 text-sm leading-relaxed mb-8">{t.about.p2}</p>
            <p className="text-white/38 text-sm leading-relaxed mb-10">{t.about.p3}</p>
            <div className="flex flex-wrap gap-2">
              {["Enterprise Software", "ERP", "Mobile Apps", "Web Platforms", "Automation", "AI Integrations"].map(tag => (
                <span key={tag} className="text-[12px] text-white/45 border border-white/[0.08] px-3 py-1 rounded-full font-medium">{tag}</span>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-[#0a0c18] border border-white/[0.06] rounded-2xl p-8 space-y-5">
              {t.about.bars.map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/55 text-[13px] font-semibold">{bar.label}</span>
                    <span className="text-white/25 text-xs">{BAR_PCTS[i]}%</span>
                  </div>
                  <div className="h-[3px] bg-white/[0.05] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${BAR_PCTS[i]}%`, background: BAR_COLORS[i], opacity: 0.75 }} />
                  </div>
                </div>
              ))}
              <div className="pt-5 border-t border-white/[0.05] grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-black text-white">{t.about.stat1val}</div>
                  <div className="text-white/30 text-[11px] mt-0.5">{t.about.stat1lbl}</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">{t.about.stat2val}</div>
                  <div className="text-white/30 text-[11px] mt-0.5">{t.about.stat2lbl}</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">{t.about.stat3val}</div>
                  <div className="text-white/30 text-[11px] mt-0.5">{t.about.stat3lbl}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#04050a] border-t border-white/[0.04] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.about.whyBadge}</span>
            <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight mt-3">{t.about.whyH2}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {WHY.map(({ Icon }, i) => {
              const item = t.about.why[i];
              return (
                <div key={i} className="bg-[#07080d] border border-white/[0.06] rounded-2xl p-6 hover:border-[#7600E0]/30 transition-all group">
                  <div className="w-10 h-10 bg-[#7600E0]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#7600E0]/18 transition-colors">
                    <Icon size={17} className="text-[#B060FF]" />
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                  <p className="text-white/38 text-[13px] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold rounded-xl transition-all hover:-translate-y-0.5">
              {t.about.ctaBtn} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
