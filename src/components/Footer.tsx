import { Truck, Phone, Facebook } from "lucide-react";

const FACEBOOK = "https://www.facebook.com/profile.php?id=61584410912839";

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto container-padding">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-accent flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-extrabold text-lg">Trasportatore</div>
                <div className="text-[10px] font-semibold tracking-widest text-white/60">🇹🇳 TUNISIE • ITALIE 🇮🇹</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Transport fiable, rapide et sécurisé entre la Tunisie et l'Italie. Votre partenaire de confiance.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-accent-glow">Navigation</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#about" className="hover:text-accent-glow transition-colors">À propos</a></li>
              <li><a href="#services" className="hover:text-accent-glow transition-colors">Services</a></li>
              <li><a href="#why" className="hover:text-accent-glow transition-colors">Pourquoi nous</a></li>
              <li><a href="#testimonials" className="hover:text-accent-glow transition-colors">Témoignages</a></li>
              <li><a href="#contact" className="hover:text-accent-glow transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-accent-glow">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:+393756493270" className="hover:text-white transition-colors">+39 375 649 3270</a>
              </li>
              <li className="flex items-center gap-2">
                <Facebook className="w-4 h-4 text-accent" />
                <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Page Facebook</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Trasportatore. Tous droits réservés. — Transport Tunisie 🇹🇳 Italie 🇮🇹
        </div>
      </div>
    </footer>
  );
};

export default Footer;
