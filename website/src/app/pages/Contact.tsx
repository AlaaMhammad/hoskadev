import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, MapPin, Mail, Globe, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { T } from "../i18n/translations";

const inputCls = "w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#7600E0]/50 focus:bg-white/[0.06] transition-all";

export default function Contact() {
  const { lang } = useLanguage();
  const t = T[lang];
  const ff = lang === "ar" ? "Tajawal, sans-serif" : "Manrope, sans-serif";

  const [form, setForm] = useState({ nom: "", entreprise: "", email: "", telephone: "", type: "", budget: "", besoin: "" });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`HOSKA DEV — ${form.type || "Demande"}`);
    const body = encodeURIComponent(
      `${t.contact.nom}: ${form.nom}\n` +
      `${t.contact.entreprise}: ${form.entreprise}\n` +
      `${t.contact.email}: ${form.email}\n` +
      `${t.contact.phone}: ${form.telephone}\n` +
      `${t.contact.typeLbl}: ${form.type}\n` +
      `${t.contact.budgetLbl}: ${form.budget}\n\n` +
      `${t.contact.besoinLbl}:\n${form.besoin}`
    );
    window.open(`mailto:contact@hoskadev.com?subject=${subject}&body=${body}`);
    setSent(true);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Bonjour HOSKA DEV,\n\n` +
      `${t.contact.nom}: ${form.nom}\n` +
      `${t.contact.entreprise}: ${form.entreprise}\n` +
      `${t.contact.email}: ${form.email}\n` +
      `${t.contact.phone}: ${form.telephone}\n` +
      `${t.contact.typeLbl}: ${form.type}\n` +
      `${t.contact.budgetLbl}: ${form.budget}\n\n` +
      `${t.contact.besoinLbl}:\n${form.besoin}`
    );
    window.open(`https://wa.me/213774393983?text=${msg}`, "_blank");
  };

  return (
    <div style={{ fontFamily: ff }}>
      <div className="pt-32 pb-16 px-6 bg-[#07080d]">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#7600E0] text-[11px] font-bold tracking-[0.16em] uppercase">{t.contact.badge}</span>
          <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 tracking-tight leading-[1.0]">{t.contact.h1}</h1>
          <p className="text-white/42 mt-5 max-w-2xl text-[16px] leading-relaxed">{t.contact.sub}</p>
        </div>
      </div>

      <section className="bg-[#07080d] px-6 pb-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <div className="space-y-4 mb-10">
              {[
                { Icon: MapPin, label: "El Oued — Algérie" },
                { Icon: MapPin, label: "Bab Ezzouar — Alger, Algérie" },
                { Icon: Phone, label: "+213 774 393 983" },
                { Icon: Mail, label: "contact@hoskadev.com" },
                { Icon: Globe, label: "www.hoskadev.com" },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#7600E0]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-[#B060FF]" />
                  </div>
                  <span className="text-white/50 text-[14px]">{label}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#0a0c18] border border-white/[0.06] rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-3">{t.contact.responseLbl}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-4">
                {t.contact.responseText}
              </p>
              <p className="text-white/40 text-sm leading-relaxed">
                {t.contact.responseText2}
              </p>
            </div>
          </div>

          {sent ? (
            <div className="bg-[#0a0c18] border border-[#7600E0]/30 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-[#7600E0]/15 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#7600E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-white text-2xl font-black mb-3">{t.contact.sentH2}</h2>
              <p className="text-white/45 text-[15px] leading-relaxed">{t.contact.sentSub}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#0a0c18] border border-white/[0.06] rounded-2xl p-8">
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { k: "nom" as const, label: t.contact.nom, ph: t.contact.nomPh },
                  { k: "entreprise" as const, label: t.contact.entreprise, ph: t.contact.entreprisePh },
                  { k: "email" as const, label: t.contact.email, ph: t.contact.emailPh },
                  { k: "telephone" as const, label: t.contact.phone, ph: t.contact.phonePh },
                ].map(f => (
                  <div key={f.k}>
                    <label className="block text-white/40 text-[11px] font-bold mb-2 tracking-[0.1em] uppercase">{f.label}</label>
                    <input type="text" placeholder={f.ph} value={form[f.k]} onChange={set(f.k)} required className={inputCls} />
                  </div>
                ))}

                <div>
                  <label className="block text-white/40 text-[11px] font-bold mb-2 tracking-[0.1em] uppercase">{t.contact.typeLbl}</label>
                  <select value={form.type} onChange={set("type")} required className={inputCls} style={{ colorScheme: "dark" }}>
                    <option value="" disabled>{t.contact.typePh}</option>
                    {t.contact.projectTypes.map(pt => <option key={pt} value={pt}>{pt}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-white/40 text-[11px] font-bold mb-2 tracking-[0.1em] uppercase">{t.contact.budgetLbl}</label>
                  <select value={form.budget} onChange={set("budget")} required className={inputCls} style={{ colorScheme: "dark" }}>
                    <option value="" disabled>{t.contact.budgetPh}</option>
                    {t.contact.budgets.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-white/40 text-[11px] font-bold mb-2 tracking-[0.1em] uppercase">{t.contact.besoinLbl}</label>
                  <textarea rows={5} placeholder={t.contact.besoinPh} value={form.besoin} onChange={set("besoin")} required className={inputCls + " resize-none"} />
                </div>
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <button type="submit" className="flex items-center justify-center gap-2 py-4 bg-[#7600E0] hover:bg-[#6200C0] text-white font-bold rounded-xl transition-all hover:-translate-y-0.5">
                  <Mail size={15} /> {t.contact.btnEmail}
                </button>
                <button type="button" onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-2 py-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-xl transition-all hover:-translate-y-0.5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  {t.contact.btnWa}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
