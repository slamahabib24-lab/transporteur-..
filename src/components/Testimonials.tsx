import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Karim Ben Salah",
    city: "Tunis 🇹🇳",
    text: "Service vraiment professionnel ! Mon colis est arrivé à Milan en parfait état et dans les délais. Je recommande à 100%.",
    rating: 5,
    lang: "fr",
  },
  {
    name: "محمد العياري",
    city: "صفاقس 🇹🇳",
    text: "خدمة ممتازة وسريعة، الفريق محترف ويتعامل بكل أمانة. شكراً تراسبورتاتوري!",
    rating: 5,
    lang: "ar",
  },
  {
    name: "Sofia Romano",
    city: "Roma 🇮🇹",
    text: "Servizio eccellente, comunicazione chiara su WhatsApp e prezzi onesti. Consigliatissimo per chi spedisce verso la Tunisia.",
    rating: 5,
    lang: "it",
  },
  {
    name: "Amira Hammami",
    city: "Sousse 🇹🇳",
    text: "J'ai envoyé plusieurs colis à ma famille en Italie, toujours impeccable. Équipe à l'écoute et très réactive sur WhatsApp.",
    rating: 5,
    lang: "fr",
  },
  {
    name: "ياسين بن علي",
    city: "Milano 🇮🇹",
    text: "أفضل خدمة نقل بين تونس وإيطاليا. الأسعار مناسبة والتعامل راقي ومحترم.",
    rating: 5,
    lang: "ar",
  },
  {
    name: "Marco Bianchi",
    city: "Napoli 🇮🇹",
    text: "Affidabili, puntuali e trasparenti sui costi. Una vera garanzia per le spedizioni Tunisia-Italia.",
    rating: 5,
    lang: "it",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-bold text-sm tracking-widest uppercase mb-4">
            Témoignages
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary mb-4">
            Ce que disent <span className="gradient-text">nos clients</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-muted-foreground font-semibold">4.9/5 — Plus de 500 clients satisfaits</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => {
            const isRtl = t.lang === "ar";
            return (
              <div
                key={i}
                dir={isRtl ? "rtl" : "ltr"}
                className="relative bg-white rounded-3xl p-7 shadow-soft hover:shadow-card transition-all duration-500 hover:-translate-y-1 border border-border/50"
              >
                <Quote className={`absolute top-6 ${isRtl ? "left-6" : "right-6"} w-10 h-10 text-accent/20`} />

                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-foreground leading-relaxed mb-6 relative z-10">"{t.text}"</p>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-11 h-11 rounded-full bg-gradient-primary text-white font-bold flex items-center justify-center text-sm shadow-soft">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-primary">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.city}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
