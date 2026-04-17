import { useEffect, useState } from "react";
import { Menu, X, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "À propos" },
  { href: "#services", label: "Services" },
  { href: "#why", label: "Pourquoi nous" },
  { href: "#gallery", label: "Galerie" },
  { href: "#testimonials", label: "Avis" },
  { href: "#contact", label: "Contact" },
];

const WHATSAPP = "https://wa.me/393756493270?text=Bonjour%20je%20veux%20plus%20d'informations";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-soft border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="container mx-auto container-padding flex items-center justify-between h-18 py-3">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-accent rounded-xl blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
            <div className="relative w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-card">
              <Truck className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          <div className="leading-tight">
            <div className={cn("font-display font-extrabold text-lg transition-colors", scrolled ? "text-primary" : "text-white")}>
              Trasportatore
            </div>
            <div className={cn("text-[10px] font-semibold tracking-widest transition-colors", scrolled ? "text-muted-foreground" : "text-white/70")}>
              🇹🇳 TUNISIE • ITALIE 🇮🇹
            </div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm font-medium transition-colors relative group",
                scrolled ? "text-foreground hover:text-primary" : "text-white/90 hover:text-white"
              )}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button asChild variant="whatsapp" size="lg">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "lg:hidden p-2 rounded-lg transition-colors",
            scrolled ? "text-primary hover:bg-secondary" : "text-white hover:bg-white/10"
          )}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-border animate-fade-in">
          <div className="container mx-auto container-padding py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-foreground hover:text-primary font-medium py-2 border-b border-border/50"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="whatsapp" size="lg" className="mt-2">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Contacter sur WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
