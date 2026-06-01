import { CheckCircle2 } from "lucide-react";
import marineImg from "@/assets/marine-coating.jpg";

const points = [
  "Experienced, in-house team of professionals",
  "Premium-quality, internationally sourced raw materials",
  "Marine and industrial coatings rated for harsh environments",
  "Modern paint manufacturing with strict QC at every batch",
  "Transparent, competitive pricing with no hidden charges",
  "Fast project mobilisation and on-time delivery",
  "Clean, dust-controlled finishing on every site",
  "Trusted by homeowners, contractors and corporates",
  "International workmanship standards, locally accountable",
  "Operational presence across Delta, Edo and Lagos States",
];

export function WhyUs() {
  return (
    <section
      id="why"
      className="relative py-24 sm:py-32 bg-primary text-primary-foreground overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <img src={marineImg} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> Why Embro
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-balance">
            Ten reasons clients keep coming back.
          </h2>
          <p className="mt-5 text-primary-foreground/80 text-lg leading-relaxed">
            We don&apos;t just paint surfaces — we protect investments. Every project is engineered,
            applied and inspected against a single benchmark: world-class.
          </p>
          <div className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-primary-foreground/[0.08] px-5 py-4 border border-primary-foreground/15 border-l-4 border-l-ember shadow-card">
            <div className="font-display text-3xl text-ember">99%</div>
            <div className="text-sm text-primary-foreground/80 leading-tight">
              Client satisfaction across
              <br />
              residential &amp; corporate projects
            </div>
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 gap-4">
          {points.map((p) => (
            <li
              key={p}
              className="flex min-h-20 gap-3 items-start rounded-xl bg-primary-foreground/[0.08] border border-primary-foreground/15 p-4 shadow-card transition-colors hover:border-ember/60 hover:bg-primary-foreground/[0.12]"
            >
              <CheckCircle2 className="size-5 text-ember shrink-0 mt-0.5" />
              <span className="text-sm text-primary-foreground/90 leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
