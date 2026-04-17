import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import MarketingBanner from "@/components/MarketingBanner";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <MarketingBanner />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />

      {/* JSON-LD SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MovingCompany",
            name: "Trasportatore",
            description: "Transport fiable entre la Tunisie et l'Italie. Service rapide, sécurisé et professionnel.",
            telephone: "+393756493270",
            areaServed: ["Tunisia", "Italy"],
            sameAs: ["https://www.facebook.com/profile.php?id=61584410912839"],
            priceRange: "€€",
          }),
        }}
      />
    </div>
  );
};

export default Index;
