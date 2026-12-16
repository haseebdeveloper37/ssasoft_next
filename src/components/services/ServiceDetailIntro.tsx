import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ServiceDetailIntro({ description }: { description?: string }) {
  return (
    <section className="service-detail">
      {description && <p className="service-detail-description">{description}</p>}
      <Link className="service-detail-back" href="/services/">
        <ArrowLeft size={18} aria-hidden="true" />
        All Services
      </Link>
    </section>
  );
}
