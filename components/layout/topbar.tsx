import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export function Topbar() {
  return (
    <div className="bg-primary text-surface">
      <Container className="flex items-center justify-between py-2 text-sm">
        <p>{siteConfig.hours}</p>
        <p className="hidden sm:block">{siteConfig.tagline}</p>
      </Container>
    </div>
  );
}