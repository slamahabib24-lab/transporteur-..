import { ShieldCheck, Rocket, Tag, Headphones } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    fr: "Fiabilité",
    it: "Affidabilità",
    ar: "الموثوقية",
    desc: "Engagement total sur chaque livraison, sans compromis.",
  },
  {
    icon: Rocket,
    fr: "Rapidité",
    it: "Rapidità",
    ar: "السرعة",
    desc: "Délais optimisés grâce à notre logistique intégrée.",
  },
  {
    icon: Tag,
    fr: "Prix compétitifs",
    it: "Prezzi competitivi",
    ar: "أسعار تنافسية",
    desc: "Tarifs transparents adaptés à tous les budgets.",
  },
  {
    icon: Headphones,
    fr: "Service client réactif",
    it: "Assistenza clienti efficiente",
    ar: "خدمة عملاء متميزة",
    desc: "Une équipe disponible 7j/7 sur WhatsApp.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why" className="section-padding bg-gradient-to-br from-primary via-primary to-primary-glow text-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-accent blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-gold blur-3xl" />
      </div>

      <div className="container mx-auto container-padding relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent-glow font-bold text-sm tracking-widest uppercase mb-4">
            Pourquoi nous choisir
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-4">
            Quatre raisons qui font <span className="text-accent-glow">la différence</span>
          </h2>
          <p className="text-white/70 text-lg">
            L'expertise et la passion au service de vos envois.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div
              key={r.fr}
              className="group glass rounded-3xl p-7 hover:bg-white/15 transition-all duration-500 hover:-translate-y-2 border border-white/20"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-accent flex items-center justify-center mb-5 shadow-glow group-hover:scale-110 transition-transform">
                <r.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-1">{r.fr}</h3>
              <div className="text-sm text-white/60 italic">{r.it}</div>
              <div dir="rtl" lang="ar" className="text-sm text-white/60 mb-3">
                {r.ar}
              </div>
              <p className="text-white/80 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
