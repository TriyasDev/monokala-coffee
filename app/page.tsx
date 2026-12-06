import { Hero } from "@/components/home/hero";
import { EventsSection } from "@/components/home/events-section";
import { MenuSection } from "@/components/home/menu-section";


export default function HomePage() {
  return (
    <>
      <Hero />
      <EventsSection />
      <MenuSection />
    </>
  );
}