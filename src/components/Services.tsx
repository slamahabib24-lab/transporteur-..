import { Package, Truck, Zap, ShieldCheck, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Package,
    titleFr: "Transport de colis",
    titleIt: "Trasporto pacchi",
    titleAr: "نقل الطرود",
    desc: "Envoi sécurisé de vos colis personnels et cadeaux entre familles.",
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: Truck,
    titleFr: "Transport de marchandises",
    titleIt: "Trasporto merci",
    titleAr: "نقل البضائع",
    desc: "Solutions logistiques complètes pour entreprises et commerces.",
    color: "from-primary to-primary-glow",
  },
  {
    icon: Zap,
    titleFr: "Livraison rapide",
    titleIt: "Consegna rapida",
    titleAr: "توصيل سريع",
    desc: "Délais courts et acheminement express porte-à-porte.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: ShieldCheck,
    titleFr: "Service sécurisé",
    titleIt: "Servizio sicuro",
    titleAr: "خدمة آمنة",
    desc: "Suivi complet et manutention soignée de chaque envoi.",
    color: "from-accent to-accent-glow",
  },
];

const WHATSAPP = "https://wa.me/393756493270?text=Bonjour%20je%20veux%20plus%20d'informations";

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-bold text-sm tracking-widest uppercase mb-4">
            Nos Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary mb-4">
            Des solutions adaptées à <span className="gradient-text">tous vos besoins</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Que vous soyez particulier ou professionnel, nous gérons votre transport de A à Z.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <a
              key={s.titleFr}
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white rounded-3xl p-7 shadow-soft hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 border border-border/50 overflow-hidden"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Hover gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-card mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  <s.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-display font-bold text-xl text-primary group-hover:text-white transition-colors mb-1">
                  {s.titleFr}
                </h3>
                <div className="text-xs italic text-muted-foreground group-hover:text-white/80 transition-colors mb-1">
                  {s.titleIt}
                </div>
                <div dir="rtl" lang="ar" className="text-xs text-muted-foreground group-hover:text-white/80 transition-colors mb-3">
                  {s.titleAr}
                </div>

                <p className="text-sm text-muted-foreground group-hover:text-white/90 transition-colors mb-4 leading-relaxed">
                  {s.desc}
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-accent group-hover:text-white transition-colors">
                  Demander un devis
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
