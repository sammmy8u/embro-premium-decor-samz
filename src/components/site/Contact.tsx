import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useState } from "react";

export function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Quote request received. We'll be in touch within 24 hours.");
      (e.target as HTMLFormElement).reset();
      setLoading(false);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-ember font-semibold flex items-center gap-2">
            <span className="w-8 h-0.5 bg-ember" /> Get in touch
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl text-primary text-balance">
            Let&apos;s color your next project.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Tell us about your space — residential, commercial, marine or industrial.
            We&apos;ll respond with a tailored quote within 24 hours.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex gap-4">
              <div className="size-11 rounded-xl bg-gradient-ember grid place-items-center text-ember-foreground shrink-0">
                <MapPin className="size-5" />
              </div>
              <div>
                <div className="font-medium text-primary">Headquarters</div>
                <div className="text-sm text-muted-foreground">Asaba, Delta State, Nigeria</div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-11 rounded-xl bg-gradient-gold grid place-items-center text-gold-foreground shrink-0">
                <Phone className="size-5" />
              </div>
              <div>
                <div className="font-medium text-primary">Call us directly</div>
                <a href="tel:08051190881" className="block text-sm text-muted-foreground hover:text-primary">0805 119 0881</a>
                <a href="tel:07010600063" className="block text-sm text-muted-foreground hover:text-primary">0701 060 0063</a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-11 rounded-xl bg-gradient-ember grid place-items-center text-ember-foreground shrink-2">
                <Mail className="size-5" />
              </div>
              <div>
                <div className="font-medium text-primary">Email</div>
                <a href="mailto:Oghenekumeokukeren@gmail.com" className="text-sm text-muted-foreground hover:text-ember">Oghenekumeokukeren@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl overflow-hidden shadow-card border h-56">
            <iframe
              title="Embro Paint and Decor Asaba location map"
              src="https://www.google.com/maps?q=Asaba,Delta+State,Nigeria&output=embed"
              className="w-full h-full grayscale-[30%] contrast-110"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-card border rounded-3xl p-8 sm:p-10 shadow-elegant">
          <h3 className="font-display text-2xl text-primary">Request a free quote</h3>
          <p className="text-sm text-muted-foreground mt-1">All fields below are required.</p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" required placeholder="080..." />
            </div>
          </div>
          <div className="space-y-2 mt-4">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="you@email.com" />
          </div>
          <div className="space-y-2 mt-4">
            <Label htmlFor="service">Project type</Label>
            <Input id="service" required placeholder="e.g. Residential repainting in Asaba" />
          </div>
          <div className="space-y-2 mt-4">
            <Label htmlFor="message">Project details</Label>
            <Textarea id="message" rows={5} required placeholder="Tell us about size, scope, and timeline..." />
          </div>

          <Button type="submit" disabled={loading} size="lg" className="w-full mt-6 bg-gradient-ember border-0 text-ember-foreground hover:opacity-90 rounded-full h-12">
            <Send className="size-4 mr-2" />
            {loading ? "Sending..." : "Send request"}
          </Button>
        </form>
      </div>
    </section>
  );
}
