import Image from "next/image";

export default function ServicesHero({ title = "Our Services" }: { title?: string }) {
  return (
    <section className="services-hero">
      <Image
        className="services-hero-bg"
        src="/media/services/services-banner.webp"
        alt=""
        fill
        sizes="100vw"
        priority
      />
      <h1>{title}</h1>
    </section>
  );
}
