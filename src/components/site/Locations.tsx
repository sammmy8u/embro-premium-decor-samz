import { MapPin } from "lucide-react";

const offices = [
  { state: "Delta State", city: "Asaba", role: "Headquarters", note: "Manufacturing, head office &amp; showroom." },
  { state: "Edo State", city: "Benin City", role: "Regional Office", note: "Project operations &amp; supply hub." },
  { state: "Lagos State", city: "Lagos", role: "Commercial Office", note: "Marine, industrial &amp; corporate clients." },
];

export function Locations() {
  return (
    <section id="locations" className="py-24 sm:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> Where to find us
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Three offices. Global reach.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {offices.map((o) => (
            <div key={o.state} className="relative bg-card rounded-2xl p-8 border shadow-card hover-lift overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-ember" />
              <MapPin className="size-7 text-ember" />
              <div className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">{o.role}</div>
              <h3 className="font-display text-2xl text-primary mt-1">{o.city}</h3>
              <div className="text-sm text-muted-foreground">{o.state}, Nigeria</div>
              <p
                className="mt-4 text-sm text-foreground/80"
                dangerouslySetInnerHTML={{ __html: o.note }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
