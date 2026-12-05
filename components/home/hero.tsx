import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-surface">
      <Container className="py-16 md:py-24">
        <p className="font-heading text-sm font-black uppercase tracking-widest text-primary">
          Coffee & Space
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-primary sm:text-5xl md:text-6xl">
          {siteConfig.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{siteConfig.description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/#menu">Lihat Menu</ButtonLink>
          <ButtonLink href="/#events" variant="outline">Event Terdekat</ButtonLink>
        </div>
      </Container>
    </section>
  );
}