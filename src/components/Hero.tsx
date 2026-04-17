import { ArrowRight, Facebook, ShieldCheck, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-truck.jpg";

const WHATSAPP = "https://wa.me/393756493270?text=Bonjour%20je%20veux%20plus%20d'informations";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61584410912839";

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
  </svg>
);

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Camion international Trasportatore sur route côtière Tunisie Italie"
          className="w-full h-full object-cover scale-105"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto container-padding pt-32 pb-20 z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-white text-sm font-semibold tracking-wide">
              🇹🇳 Tunisie ⇄ Italie 🇮🇹 — Service Premium
            </span>
          </div>

          {/* Main title - trilingual */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] mb-6 animate-fade-in-up">
            Transport fiable entre la{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-accent-glow via-accent to-accent-glow bg-clip-text text-transparent">
                Tunisie
              </span>
            </span>{" "}
            🇹🇳 et l'Italie 🇮🇹
          </h1>

          {/* Subtitles */}
          <p className="text-lg md:text-xl text-white/90 mb-3 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Rapide, sécurisé et professionnel pour tous vos envois.
          </p>
          <p className="text-base text-white/70 italic mb-2 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Servizio rapido, sicuro e professionale per tutte le vostre spedizioni.
          </p>
          <p className="text-base text-white/70 mb-10 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.25s" }} dir="rtl" lang="ar">
            خدمة سريعة وآمنة واحترافية لجميع شحناتكم
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button asChild variant="whatsapp" size="xl" className="group">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-5 h-5" />
                Contacter sur WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">
                <Facebook className="w-5 h-5" />
                Voir notre Facebook
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            {[
              { icon: ShieldCheck, label: "100%", sub: "Sécurisé" },
              { icon: Zap, label: "Rapide", sub: "Livraison express" },
              { icon: Globe, label: "Direct", sub: "Tunisie ⇄ Italie" },
            ].map((item) => (
              <div key={item.sub} className="glass rounded-2xl p-4 text-center hover:bg-white/15 transition-all hover:-translate-y-1">
                <item.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <div className="text-white font-bold text-lg">{item.label}</div>
                <div className="text-white/70 text-xs">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
