import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import carImage from "@/assets/car.png";

gsap.registerPlugin(ScrollTrigger);

interface StatCardProps {
  percentage: string;
  description: string;
  variant: "yellow" | "dark" | "blue" | "orange";
  delay?: number;
}

const variantClasses: Record<StatCardProps["variant"], string> = {
  yellow: "bg-stat-yellow text-stat-yellow-fg",
  dark: "bg-stat-dark text-stat-dark-fg",
  blue: "bg-stat-blue text-stat-blue-fg",
  orange: "bg-stat-orange text-stat-orange-fg",
};

function StatCard({ percentage, description, variant, delay = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40, scale: 0.92 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        delay,
        ease: "power3.out",
      }
    );
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`rounded-2xl p-6 min-w-[200px] max-w-[260px] opacity-0 ${variantClasses[variant]}`}
    >
      <p className="font-display text-6xl leading-none mb-2">{percentage}</p>
      <p className="text-sm font-medium leading-snug opacity-80">{description}</p>
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Banner reveal on load
      gsap.fromTo(
        bannerRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.9, ease: "power4.inOut", delay: 0.2 }
      );

      // Headline reveal after banner
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 0, letterSpacing: "0.5em" },
        {
          opacity: 1,
          letterSpacing: "0.04em",
          duration: 1,
          delay: 0.6,
          ease: "power3.out",
        }
      );

      // Car scroll animation — moves from right edge to left across viewport
      if (carRef.current && sectionRef.current) {
        // Set initial position off-screen to the right
        gsap.set(carRef.current, { x: "80vw", willChange: "transform" });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
          onUpdate: (self) => {
            const progress = self.progress;
            // From 80vw (right, off-screen) to -60vw (left, off-screen)
            // Use eased interpolation for smoother motion
            const easeProgress = progress; // GSAP's scrub already handles easing
            const xValue = 80 - easeProgress * 160;
            gsap.set(carRef.current, {
              x: `${xValue}vw`,
              force3D: true, // Enable GPU acceleration
            });
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[200vh] bg-background overflow-hidden"
    >
      {/* Sticky container so hero stays in view while scrolling */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Top stat cards */}
        <div className="flex justify-center gap-4 mb-8 px-4 flex-wrap">
          <StatCard
            percentage="58%"
            description="Increase in pick up point use"
            variant="yellow"
            delay={0.8}
          />
          <StatCard
            percentage="27%"
            description="Increase in pick up point use"
            variant="dark"
            delay={1.0}
          />
        </div>

        {/* Green headline banner */}
        <div className="relative overflow-hidden">
          <div
            ref={bannerRef}
            className="bg-primary py-4 px-8 flex items-center"
            style={{ transformOrigin: "left center" }}
          >
            <h1
              ref={headlineRef}
              className="font-display text-primary-foreground whitespace-nowrap leading-none opacity-0"
              style={{
                fontSize: "clamp(3.5rem, 10vw, 9rem)",
                letterSpacing: "0.04em",
              }}
            >
              WELCOME ITZFIZZ
            </h1>
          </div>

          {/* Car — positioned absolutely over the banner, scroll-driven */}
          <div
            className="absolute inset-0 pointer-events-none overflow-visible"
            style={{ zIndex: 10 }}
          >
            <img
              ref={carRef}
              src={carImage}
              alt="Orange sports car"
              className="absolute top-1/2 -translate-y-1/2 w-[420px] max-w-none drop-shadow-2xl"
              style={{ right: "auto", left: 0 }}
            />
          </div>
        </div>

        {/* Bottom stat cards */}
        <div className="flex justify-center gap-4 mt-8 px-4 flex-wrap">
          <StatCard
            percentage="23%"
            description="Decreased in customer phone calls"
            variant="blue"
            delay={1.2}
          />
          <StatCard
            percentage="40%"
            description="Decreased in customer phone calls"
            variant="orange"
            delay={1.4}
          />
        </div>

        {/* Scroll hint */}
        <p className="text-center text-muted-foreground text-sm mt-10 font-body tracking-widest uppercase animate-bounce">
          Scroll to drive
        </p>
      </div>
    </section>
  );
}
