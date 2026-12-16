import ServicesHero from "@/components/services/ServicesHero";
import ServiceDetailIntro from "@/components/services/ServiceDetailIntro";

/** Placeholder layout for services that don't have a hand-built page yet. */
export default function GenericServicePage({ title, description }: { title: string; description?: string }) {
  return (
    <main className="services-page">
      <ServicesHero title={title} />
      <ServiceDetailIntro description={description} />
    </main>
  );
}
