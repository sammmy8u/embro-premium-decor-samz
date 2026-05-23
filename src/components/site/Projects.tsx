import luxury from "@/assets/luxury-interior.jpg";
import hotel from "@/assets/hotel.jpg";
import marine from "@/assets/marine-coating.jpg";
import industrial from "@/assets/industrial.jpg";
import office from "@/assets/office.jpg";
import building from "@/assets/hero-building.jpg";

const projects = [
  { img: luxury, title: "Heritage Residence", tag: "Luxury Interior", loc: "Asaba, Delta" },
  { img: hotel, title: "Coastline Boutique Hotel", tag: "Commercial", loc: "Lagos" },
  { img: marine, title: "Atlantic Cargo Vessel", tag: "Marine Coating", loc: "Apapa Port" },
  { img: industrial, title: "Delta Industrial Park", tag: "Industrial", loc: "Warri" },
  { img: office, title: "Crown Corporate HQ", tag: "Decorative Finish", loc: "Benin City, Edo" },
  { img: building, title: "Sapphire Residences", tag: "Exterior Facade", loc: "Asaba, Delta" },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
              <span className="w-8 h-0.5 bg-ember" /> Selected work
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
              Projects that speak for themselves.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A glimpse into the homes, hotels, ships and industrial sites we&apos;ve
            transformed across Nigeria, Africa and the world.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`group relative overflow-hidden rounded-2xl shadow-card hover-lift ${
                i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <img
                src={p.img}
                alt={`${p.title} — ${p.tag} project by Embro`}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  i === 0 ? "h-[26rem] lg:h-full" : "h-72"
                }`}
              />
              <div className="absolute inset-1 rounded-2xl border-2 border-ember/0 group-hover:border-ember/60 transition-colors duration-500 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="inline-block text-xs uppercase tracking-[0.25em] text-ember font-semibold bg-ember/10 backdrop-blur rounded-full px-3 py-1">{p.tag}</div>
                <h3 className="mt-2 font-display text-2xl">{p.title}</h3>
                <div className="text-sm text-primary-foreground/80 mt-1">{p.loc}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
