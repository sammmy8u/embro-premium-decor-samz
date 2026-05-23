import painterImg from "@/assets/painter-work.jpg";
import factoryImg from "@/assets/factory.jpg";
import { useEffect, useRef, useState } from "react";

function Counter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setVal(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.disconnect();
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return (
    <div ref={ref}>
      <div className="font-display text-4xl sm:text-5xl text-primary">
        {val}
        <span className="text-gold">{suffix}</span>
      </div>
      <div className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={painterImg}
              loading="lazy"
              width={1280} height={1280}
              alt="Embro professional painter applying premium gold finish"
              className="w-full h-72 object-cover rounded-2xl shadow-elegant"
            />
            <img
              src={factoryImg}
              loading="lazy"
              width={1280} height={960}
              alt="Embro paint manufacturing facility"
              className="w-full h-72 object-cover rounded-2xl mt-10 shadow-card"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 glass-light rounded-2xl p-5 shadow-elegant max-w-[220px] hidden sm:block">
            <div className="font-display text-3xl text-primary">15<span className="text-ember">+</span></div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Years of mastery</div>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> About Embro
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            A global house of color, rooted in Nigeria.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            Born in Asaba and built for the world, Embro Paint &amp; Decor blends
            local craftsmanship with international manufacturing science.
            We formulate, produce and apply premium paints and protective
            coatings for residences, commercial towers, industrial plants
            and marine vessels across Nigeria, Africa and beyond.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Every drum that leaves our factory and every wall we finish carries
            the same promise: durability you can measure, beauty you can feel,
            and a service experience built on trust.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ember/30 pt-8">
            <Counter end={1200} suffix="+" label="Projects delivered" />
            <Counter end={15} suffix="+" label="Years experience" />
            <Counter end={3} suffix="+" label="Global offices" />
          </div>
        </div>
      </div>
    </section>
  );
}
