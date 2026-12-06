import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredMenu, menuCategoryLabels } from "@/data/menu";
import { formatPrice } from "@/lib/format";

export function MenuSection() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-surface py-16">
      <Container>
        <SectionHeading
          id="menu-title"
          title="Menu Unggulan"
          subtitle="Pilihan favorit pengunjung MONOKALA."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {featuredMenu.map((item) => (
            <li key={item.id} className="rounded-lg border border-border bg-background p-6">
              <p className="text-sm text-muted">{menuCategoryLabels[item.category]}</p>
              <h3 className="mt-1 font-heading text-lg font-black text-foreground">{item.name}</h3>
              <p className="mt-3 text-foreground">{item.description}</p>
              <p className="mt-4 font-heading text-lg font-black text-primary">{formatPrice(item.price)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}