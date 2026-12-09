import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { TECH } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { T } from "../i18n/translations";

function TechEcosystem({ ff }: { ff: string }) {
  const pos: [number, number][] = [
    [220, 80], [85, 155], [355, 155], [130, 270],
    [310, 270], [220, 225], [55, 340], [385, 340], [220, 360],
  ];
  const links = [[0,1],[0,2],[0,5],[1,3],[1,5],[2,4],[2,5],[3,6],[4,7],[5,8],[3,5],[4,5]];
  return (
    <svg viewBox="0 0 440 430" className="w-full max-w-lg mx-auto" style={{ fontFamily: ff }}>
      <defs>
        <radialGradient id="eg" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#7600E0" stopOpacity="0.12" /><stop offset="100%" stopColor="#7600E0" stopOpacity="0" />
        </radialGradient>
        <filter id="egl">
          <feGaussianBlur stdDeviation="3.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <pattern id="edp" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="0.5" cy="0.5" r="0.6" fill="rgba(255,255,255,0.06)" />
        </pattern>
      </defs>
      <rect width="440" height="430" fill="url(#edp)" rx="16" />
      <ellipse cx="220" cy="240" rx="210" ry="190" fill="url(#eg)" />
      {links.map(([a, b], i) => (
        <line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke="rgba(118,0,224,0.14)" strokeWidth="1" />
      ))}
      {TECH.map((t, i) => {
        const [x, y] = pos[i];
        const words = t.name.split(" ");
        return (
          <g key={t.name}>
            <circle cx={x} cy={y} r="30" fill={t.c} opacity="0.06" />
            <circle cx={x} cy={y} r="25" fill="#0a0c18" stroke={t.c} strokeWidth="1.1" strokeOpacity="0.55" filter="url(#egl)" />
            {words.length === 1
              ? <text x={x} y={y + 1} textAnchor="middle" fill="white" fontSize="8" fontWeight="700" dominantBaseline="middle">{t.name}</text>
              : <><text x={x} y={y - 4} textAnchor="middle" fill="white" fontSize="7.5" fontWeight="700">{words[0]}</text>
                 <text x={x} y={y + 7} textAnchor="middle" fill="white" fontSize="7.5" fontWeight="700">{words.slice(1).join(" ")}</text></>
            }
            <text x={x} y={y + 36} textAnchor="middle" fill={t.c} fontSize="6.5" opacity="0.75">{t.cat}</text>
            <circle cx={x} cy={y} r="3" fill={t.c} opacity="0.7">
              <animate attributeName="opacity" values="0.3;0.9;0.3" dur={`${2.4 + i * 0.22}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
    </svg>
  );
}

const CAT_KEYS = ["Mobile", "Backend", "Frontend", "Cloud & Data", "Intelligence"];

export default function Expertise() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  const CATEGORIES = [
    { label: CAT_KEYS[0], techs: ["Flutter"], desc: t.exp.cats[0].desc },
    { label: CAT_KEYS[1], techs: ["Laravel", "Node.js"], desc: t.exp.cats[1].desc },
    { label: CAT_KEYS[2], techs: ["React"], desc: t.exp.cats[2].desc },
    { label: CAT_KEYS[3], techs: ["Firebase", "Cloud", "REST APIs"], desc: t.exp.cats[3].desc },
    { label: CAT_KEYS[4], techs: ["AI & ML", "Automation"], desc: t.exp.cats[4].desc },
  ];

  return (
    <div style={{ fontFamily: ff }}>
      <div className="pt-32 pb-16 px-6 bg-[#07080d]">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.exp.badge}</span>
          <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 tracking-tight leading-[1.0]">
            {t.exp.h1a}<br />{t.exp.h1b}
          </h1>
          <p className="text-white/42 mt-5 max-w-2xl text-[16px] leading-relaxed">{t.exp.sub}</p>
        </div>
      </div>

      <section className="bg-[#07080d] px-6 pb-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <TechEcosystem ff={ff} />
          <div className="space-y-5">
            {CATEGORIES.map(cat => (
              <div key={cat.label} className="bg-[#0a0c18] border border-white/[0.06] rounded-2xl p-6 hover:border-[#7600E0]/25 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-white font-bold text-base">{cat.label}</span>
                  <div className="flex gap-1.5">
                    {cat.techs.map(techName => {
                      const tech = TECH.find(x => x.name === techName);
                      return (
                        <span key={techName} className="text-[11px] font-semibold px-2 py-0.5 rounded-full border" style={{ color: tech?.c, borderColor: `${tech?.c}40`, background: `${tech?.c}12` }}>{techName}</span>
                      );
                    })}
                  </div>
                </div>
                <p className="text-white/40 text-sm leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#04050a] border-t border-white/[0.04] py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-4">{t.exp.ctaH2}</h2>
          <p className="text-white/40 text-[15px] mb-8">{t.exp.ctaSub}</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold rounded-xl transition-all hover:-translate-y-0.5">
            {t.exp.ctaBtn} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
