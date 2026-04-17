import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const WHATSAPP = "https://wa.me/393756493270?text=Bonjour%20je%20veux%20plus%20d'informations";

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
  </svg>
);

const MarketingBanner = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto container-padding">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-shine p-1 shadow-elegant">
          <div className="relative rounded-[calc(1.5rem-4px)] bg-primary px-8 py-16 md:px-16 md:py-20 text-center overflow-hidden">
            {/* Decorations */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-gold/20 rounded-full blur-3xl" />
            <div className="absolute top-6 right-8 text-7xl opacity-20">🇮🇹</div>
            <div className="absolute bottom-6 left-8 text-7xl opacity-20">🇹🇳</div>

            <div className="relative max-w-4xl mx-auto">
              <span className="inline-block text-gold font-bold text-sm tracking-widest uppercase mb-4">
                ⭐ Notre Promesse
              </span>
              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
                Votre partenaire de confiance pour le transport entre la Tunisie et l'Italie
              </h2>
              <p className="text-white/70 italic text-lg mb-2">
                Il tuo partner di fiducia per il trasporto tra Tunisia e Italia
              </p>
              <p dir="rtl" lang="ar" className="text-white/70 text-lg mb-10">
                شريككم الموثوق في النقل بين تونس وإيطاليا
              </p>

              <Button asChild variant="whatsapp" size="xl" className="group">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-5 h-5" />
                  Demander un devis maintenant
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingBanner;
