import { Link } from "react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useCountUp, useInView } from "../hooks";
import { SOLUTIONS } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { T } from "../i18n/translations";

const PRI = "#7600E0";

function SystemsViz({ lang }: { lang: string }) {
  const cx = 220, cy = 205, r = 148;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const subs: Record<string, string[]> = {
    fr: ["Systèmes", "iOS & Android", "Plateformes", "Intelligence", "Infrastructure", "Design"],
    en: ["Systems", "iOS & Android", "Platforms", "Intelligence", "Infrastructure", "Design"],
    ar: ["الأنظمة", "iOS & Android", "المنصات", "الذكاء", "البنية", "تصميم"],
  };
  const subList = subs[lang] || subs.fr;
  const nodes = [
    { label: "ERP", angle: -90, c: PRI },
    { label: "Mobile", angle: -30, c: "#B060FF" },
    { label: "Web", angle: 30, c: "#8C00FF" },
    { label: "IA", angle: 90, c: "#6800CC" },
    { label: "Cloud", angle: 150, c: "#9400FF" },
    { label: "UI/UX", angle: 210, c: "#A030FF" },
  ].map((n, i) => ({
    ...n,
    sub: subList[i],
    x: cx + r * Math.cos(toRad(n.angle)),
    y: cy + r * Math.sin(toRad(n.angle)),
  }));

  const pids = nodes.slice(0, 3).map((_, i) => `hp${i}`);
  return (
    <svg viewBox="0 0 440 410" className="w-full h-full max-w-[520px] mx-auto" style={{ overflow: "visible", fontFamily: lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif" }}>
      <defs>
        <radialGradient id="hg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PRI} stopOpacity="0.18" />
          <stop offset="100%" stopColor={PRI} stopOpacity="0" />
        </radialGradient>
        <filter id="hgl">
          <feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <pattern id="hdp" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.7" fill="rgba(255,255,255,0.065)" />
        </pattern>
      </defs>
      <rect width="440" height="410" fill="url(#hdp)" rx="14" />
      <ellipse cx={cx} cy={cy} rx="140" ry="130" fill="url(#hg)" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 7" />
      {nodes.map((n, i) => <line key={i} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={n.c} strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 6" />)}
      <circle cx={cx} cy={cy} r={52} fill="#07080d" stroke="rgba(118,0,224,0.55)" strokeWidth="1.5" filter="url(#hgl)" />
      <circle cx={cx} cy={cy} r={46} fill="#0a0b15" />
      <text x={cx} y={cy - 6} textAnchor="middle" fill="white" fontSize="12" fontWeight="800">HOSKA</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fill={PRI} fontSize="10" fontWeight="700">DEV</text>
      <circle cx={cx} cy={cy} r="52" fill="none" stroke={PRI} strokeWidth="1">
        <animate attributeName="r" from="52" to="105" dur="3.2s" repeatCount="indefinite" begin="0s" />
        <animate attributeName="stroke-opacity" from="0.4" to="0" dur="3.2s" repeatCount="indefinite" begin="0s" />
      </circle>
      <circle cx={cx} cy={cy} r="52" fill="none" stroke={PRI} strokeWidth="1">
        <animate attributeName="r" from="52" to="105" dur="3.2s" repeatCount="indefinite" begin="1.6s" />
        <animate attributeName="stroke-opacity" from="0.4" to="0" dur="3.2s" repeatCount="indefinite" begin="1.6s" />
      </circle>
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="26" fill={n.c} opacity="0.07" />
          <circle cx={n.x} cy={n.y} r="21" fill="#0a0b15" stroke={n.c} strokeWidth="1.2" strokeOpacity="0.65" filter="url(#hgl)" />
          <text x={n.x} y={n.y + 1} textAnchor="middle" fill="white" fontSize="8.5" fontWeight="700" dominantBaseline="middle">{n.label}</text>
          <text x={n.x} y={n.y + (n.y < cy - 10 ? -32 : 32)} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7">{n.sub}</text>
          <circle cx={n.x} cy={n.y} r="2.8" fill={n.c}>
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      {pids.map((id, i) => <path key={id} id={id} d={`M ${cx} ${cy} L ${nodes[i].x} ${nodes[i].y}`} fill="none" />)}
      {nodes.slice(0, 3).map((n, i) => (
        <circle key={i} r="2.2" fill={n.c}>
          <animateMotion dur={`${2.4 + i}s`} repeatCount="indefinite" begin={`${i * 0.8}s`}><mpath href={`#${pids[i]}`} /></animateMotion>
          <animate attributeName="opacity" values="0;0.9;0" dur={`${2.4 + i}s`} repeatCount="indefinite" begin={`${i * 0.8}s`} />
        </circle>
      ))}
    </svg>
  );
}

function StatCount({ target, label }: { target: number; label: string }) {
  const { ref, inView } = useInView(0.4);
  const count = useCountUp(target, 1800, inView);
  return (
    <div ref={ref} className="text-center lg:px-8">
      <div className="text-4xl lg:text-5xl font-black text-white tracking-tight mb-1.5">+{count}</div>
      <div className="text-[13px] text-white/38 font-medium">{label}</div>
    </div>
  );
}

export default function Home() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  return (
    <div style={{ fontFamily: ff }}>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#07080d] pt-16">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(118,0,224,0.07) 0%, transparent 70%)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full" style={{ background: "radial-gradient(circle, rgba(148,0,255,0.05) 0%, transparent 70%)" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 lg:py-0 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full min-h-screen">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#7600E0]/10 border border-[#7600E0]/20 rounded-full mb-8">
              <span className="w-1.5 h-1.5 bg-[#7600E0] rounded-full animate-pulse inline-block flex-shrink-0" />
              <span className="text-[#B060FF] text-[11px] font-semibold tracking-[0.12em] uppercase">{t.home.badge}</span>
            </div>
            <h1 className="font-black text-white leading-[1.0] tracking-[-0.035em] mb-6" style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.2rem)" }}>
              {t.home.h1a}<br />
              <span style={{ backgroundImage: "linear-gradient(90deg, #7600E0, #B060FF, #8C00FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{t.home.h1b}</span><br />
              {t.home.h1c}
            </h1>
            <p className="text-white/48 text-[17px] leading-relaxed mb-10 max-w-[480px]">
              {t.home.sub}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold text-sm rounded-xl transition-all hover:-translate-y-0.5">
                {t.home.cta1} <ArrowRight size={15} />
              </Link>
              <Link to="/realisations" className="flex items-center justify-center gap-2 px-6 py-3.5 text-white/65 hover:text-white font-semibold text-sm rounded-xl border border-white/[0.09] hover:border-white/[0.18] bg-white/[0.03] hover:bg-white/[0.06] transition-all">
                {t.home.cta2} <ChevronRight size={14} />
              </Link>
            </div>
          </div>
          <div className="relative h-[340px] lg:h-[500px] flex items-center">
            <SystemsViz lang={lang} />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#07080d] border-y border-white/[0.05] py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/[0.06]">
            <StatCount target={50} label={t.home.stat1lbl} />
            <StatCount target={5} label={t.home.stat2lbl} />
            <div className="text-center lg:px-8">
              <div className="text-3xl lg:text-4xl font-black text-white tracking-tight mb-1.5">{t.home.stat3val}</div>
              <div className="text-[13px] text-white/38 font-medium">{t.home.stat3lbl}</div>
            </div>
            <div className="text-center lg:px-8">
              <div className="text-3xl lg:text-4xl font-black text-white tracking-tight mb-1.5">{t.home.stat4val}</div>
              <div className="text-[13px] text-white/38 font-medium">{t.home.stat4lbl}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions preview */}
      <section className="bg-[#07080d] py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.home.solvBadge}</span>
              <h2 className="text-4xl lg:text-5xl font-black text-white tracking-tight mt-3 leading-[1.08]">
                {t.home.solvH2a}<br />{t.home.solvH2b}
              </h2>
            </div>
            <Link to="/solutions" className="flex items-center gap-1.5 text-[#B060FF] hover:text-white text-sm font-semibold transition-colors">
              {t.home.solvMore} <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {SOLUTIONS.slice(0, 3).map(({ n, Icon, tags }, idx) => {
              const item = t.sol.items[idx];
              return (
                <div key={n} className="bg-[#0a0c16] border border-white/[0.06] rounded-2xl p-7 hover:border-[#7600E0]/30 transition-all group">
                  <div className="flex items-start justify-between mb-5">
                    <span className="text-[38px] font-black leading-none" style={{ color: "rgba(118,0,224,0.18)" }}>{n}</span>
                    <div className="w-9 h-9 bg-[#7600E0]/10 rounded-xl flex items-center justify-center group-hover:bg-[#7600E0]/18 transition-colors">
                      <Icon size={17} className="text-[#B060FF]" />
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-[17px] leading-snug mb-3">{item.title}</h3>
                  <p className="text-white/42 text-sm leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map(tag => <span key={tag} className="text-[11px] text-white/30 border border-white/[0.07] px-2.5 py-0.5 rounded-full">{tag}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 px-6 overflow-hidden bg-[#04050a]">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(118,0,224,0.09) 0%, transparent 70%)" }} />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="font-black text-white tracking-tight leading-[1.05] mb-5" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            {t.home.ctaH2a}<br />
            <span style={{ backgroundImage: "linear-gradient(90deg, #7600E0, #B060FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{t.home.ctaH2b}</span>
          </h2>
          <p className="text-white/40 text-[15px] max-w-xl mx-auto mb-8">{t.home.ctaSub}</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold text-[15px] rounded-xl transition-all hover:-translate-y-0.5">
            {t.home.ctaBtn} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
