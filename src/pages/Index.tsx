import HeroSection from "@/components/HeroSection";

const Index = () => {
  return (
    <main className="bg-background">
      <HeroSection />

      {/* Content after hero to allow scrolling */}
      <section className="min-h-screen flex items-center justify-center bg-secondary">
        <div className="text-center px-8">
          <h2
            className="font-display text-secondary-foreground mb-6"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", letterSpacing: "0.05em" }}
          >
            BUILT TO PERFORM
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            Experience the fusion of cutting-edge technology and pure driving passion. 
            Every curve engineered for exhilaration.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Index;
