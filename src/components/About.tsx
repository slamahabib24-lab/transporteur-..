import { Award, Users, MapPin } from "lucide-react";
import truckRoad from "@/assets/gallery-truck-road.jpg";
import ship from "@/assets/gallery-ship.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary/40">
      <div className="container mx-auto container-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="inline-block text-accent font-bold text-sm tracking-widest uppercase mb-4">
              À propos de nous
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary leading-tight mb-6">
              Votre pont logistique entre <span className="gradient-text">deux rives</span> de la Méditerranée
            </h2>

            <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
              <p>
                <strong className="text-foreground">Trasportatore</strong> est spécialisé dans le transport entre la Tunisie et l'Italie. Nous offrons un service rapide, sécurisé et fiable pour particuliers et professionnels.
              </p>
              <p className="italic text-base border-l-4 border-accent pl-4">
                Trasportatore è specializzato nel trasporto tra Tunisia e Italia. Offriamo un servizio rapido, sicuro e affidabile per privati e aziende.
              </p>
              <p dir="rtl" lang="ar" className="text-base border-r-4 border-accent pr-4">
                تراسبورتاتوري متخصص في النقل بين تونس وإيطاليا، ونوفر خدمة سريعة وآمنة وموثوقة للأفراد والشركات.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { icon: Users, value: "500+", label: "Clients satisfaits" },
                { icon: MapPin, value: "2", label: "Pays connectés" },
                { icon: Award, value: "5★", label: "Service premium" },
              ].map((s) => (
                <div key={s.label} className="text-center p-4 rounded-2xl bg-white shadow-soft hover:shadow-card transition-all hover:-translate-y-1">
                  <s.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <div className="font-display font-extrabold text-2xl text-primary">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-shine rounded-3xl blur-2xl opacity-20" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-card">
                  <img src={truckRoad} alt="Camion en route" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="aspect-square rounded-3xl bg-gradient-primary p-6 flex flex-col justify-between text-white shadow-elegant">
                  <div className="text-5xl">🇹🇳</div>
                  <div>
                    <div className="font-display font-bold text-xl">Tunisie</div>
                    <div className="text-white/70 text-sm">Point de départ</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-12">
                <div className="aspect-square rounded-3xl bg-gradient-accent p-6 flex flex-col justify-between text-white shadow-elegant">
                  <div className="text-5xl">🇮🇹</div>
                  <div>
                    <div className="font-display font-bold text-xl">Italie</div>
                    <div className="text-white/80 text-sm">Destination</div>
                  </div>
                </div>
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-card">
                  <img src={ship} alt="Cargo en mer" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
