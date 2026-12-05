import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer id="location" className="border-t border-border bg-surface">
      <Container className="grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-primary">{siteConfig.name}</p>
          <p className="mt-3 text-muted">{siteConfig.tagline}</p>
        </div>

        <div>
          <h2 className="font-heading text-sm font-black text-primary">Jam Buka</h2>
          <p className="mt-3 text-foreground">{siteConfig.hours}</p>
        </div>

        <div>
          <h2 className="font-heading text-sm font-black text-primary">Lokasi</h2>
          <address className="mt-3 not-italic text-foreground">{siteConfig.address}</address>
          {siteConfig.instagram && (
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-bold text-primary underline"
            >
              Instagram
            </a>
          )}
        </div>
      </Container>

      <div className="border-t border-border py-4 text-center text-sm text-muted">
        © {new Date().getFullYear()} {siteConfig.name}. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}