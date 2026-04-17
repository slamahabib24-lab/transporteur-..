import truckRoad from "@/assets/gallery-truck-road.jpg";
import containers from "@/assets/gallery-containers.jpg";
import ship from "@/assets/gallery-ship.jpg";
import warehouse from "@/assets/gallery-warehouse.jpg";
import hero from "@/assets/hero-truck.jpg";

const items = [
  { src: hero, alt: "Camion sur route côtière", tag: "Transport routier", size: "lg" },
  { src: containers, alt: "Conteneurs au port", tag: "Conteneurs" },
  { src: ship, alt: "Cargo maritime", tag: "Maritime" },
  { src: warehouse, alt: "Entrepôt logistique", tag: "Entrepôt" },
  { src: truckRoad, alt: "Livraison express", tag: "Express" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding bg-secondary/40">
      <div className="container mx-auto container-padding">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-bold text-sm tracking-widest uppercase mb-4">
            Galerie
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-primary mb-4">
            Notre flotte en <span className="gradient-text">action</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Camions, conteneurs et logistique : la qualité au quotidien.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[260px]">
          <div className="col-span-2 row-span-2 relative group rounded-3xl overflow-hidden shadow-card">
            <img src={items[0].src} alt={items[0].alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <span className="inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                {items[0].tag}
              </span>
              <h3 className="text-white font-display font-bold text-2xl">{items[0].alt}</h3>
            </div>
          </div>

          {items.slice(1).map((it) => (
            <div key={it.tag} className="relative group rounded-3xl overflow-hidden shadow-card">
              <img src={it.src} alt={it.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-4">
                <span className="inline-block bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-1">
                  {it.tag}
                </span>
                <h3 className="text-white font-display font-bold text-base">{it.alt}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
