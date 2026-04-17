import { Phone, Facebook, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP = "https://wa.me/393756493270?text=Bonjour%20je%20veux%20plus%20d'informations";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61584410912839";
const PHONE = "+393756493270";

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-secondary/40">
      <div className="container mx-auto container-padding">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-bold text-sm tracking-widest uppercase mb-4">
            Contactez-nous
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary mb-4">
            Prêt à expédier ? <span className="gradient-text">Parlons-en.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Réponse rapide sur WhatsApp — devis gratuit en quelques minutes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* WhatsApp big card */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-3xl p-10 bg-gradient-accent text-white shadow-elegant hover:shadow-glow transition-all duration-500 hover:-translate-y-2"
          >
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <WhatsAppIcon className="w-8 h-8" />
              </div>
              <h3 className="font-display text-3xl font-extrabold mb-2">WhatsApp</h3>
              <p className="text-white/90 mb-6">Le moyen le plus rapide de nous joindre.</p>
              <div className="font-bold text-2xl mb-6">+39 375 649 3270</div>
              <div className="inline-flex items-center gap-2 bg-white text-accent font-bold px-6 py-3 rounded-full shadow-card group-hover:scale-105 transition-transform">
                <WhatsAppIcon className="w-4 h-4" />
                Démarrer la conversation
              </div>
            </div>
          </a>

          {/* Other contacts */}
          <div className="space-y-4">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-soft hover:shadow-card transition-all hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-card group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Téléphone</div>
                <div className="font-display font-bold text-primary text-lg">+39 375 649 3270</div>
              </div>
            </a>

            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-soft hover:shadow-card transition-all hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#1877F2] flex items-center justify-center shadow-card group-hover:scale-110 transition-transform">
                <Facebook className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Facebook</div>
                <div className="font-display font-bold text-primary text-lg">Suivez Trasportatore</div>
              </div>
            </a>

            <div className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-soft">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold to-amber-600 flex items-center justify-center shadow-card">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Zone</div>
                <div className="font-display font-bold text-primary text-lg">🇹🇳 Tunisie ⇄ Italie 🇮🇹</div>
              </div>
            </div>

            <div className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-soft">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-card">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Disponibilité</div>
                <div className="font-display font-bold text-primary text-lg">7j/7 — Réponse rapide</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
