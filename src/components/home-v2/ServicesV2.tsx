import Link from "next/link";
import {
  ArrowRight,
  ChartColumn,
  CloudUpload,
  CodeXml,
  Cpu,
  Megaphone,
  MessageSquareMore,
  Network,
  PenTool,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  SquareCode,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

type Service = { title: string; text: string; href: string; icon: LucideIcon };

// Placeholder link for services without a page yet.
const NO_PAGE = "#";

const services: Service[] = [
  { title: "AI Development", text: "AI tools, assistants, and automation built into your everyday workflows.", href: "/services/ai-development/", icon: Cpu },
  { title: "Web Development", text: "Fast, secure websites and web applications built to scale.", href: "/services/web-development/", icon: SquareCode },
  { title: "Mobile App Development", text: "Native and cross-platform apps for iOS and Android.", href: "/services/mobile-app-development/", icon: Smartphone },
  { title: "Software Development", text: "Custom software designed around real business requirements.", href: "/services/custom-software-development/", icon: CodeXml },
  { title: "E-commerce Development", text: "Storefronts and commerce platforms built to convert and grow.", href: "/services/ecommerce-development/", icon: ShoppingBag },
  { title: "Graphic Design", text: "Brand visuals and interfaces with a consistent, professional finish.", href: NO_PAGE, icon: PenTool },
  { title: "Digital Marketing", text: "SEO, content, and campaigns that bring in qualified demand.", href: "/services/digital-marketing/", icon: Megaphone },
  { title: "IT Consulting", text: "Technical planning and guidance for confident technology decisions.", href: "/services/custom-software-development/software-development-consulting/", icon: MessageSquareMore },
  { title: "Digital Transformation Consulting", text: "Modernize processes and systems with a clear, staged roadmap.", href: "/services/custom-software-development/legacy-application-modernization/", icon: RefreshCw },
  { title: "IT Staff Augmentation", text: "Developers, designers, and specialists who extend your team.", href: NO_PAGE, icon: UserPlus },
  { title: "Enterprise Platforms Integrations", text: "Connect ERPs, CRMs, and business tools into one flow.", href: "/services/custom-software-development/software-integration/", icon: Network },
  { title: "Cloud & DevOps", text: "Cloud infrastructure, CI/CD pipelines, and reliable deployments.", href: "/services/custom-software-development/cloud-native-application-development/", icon: CloudUpload },
  { title: "Data & Analytics", text: "Dashboards and analytics that turn data into decisions.", href: "/services/ai-development/predictive-analytics/", icon: ChartColumn },
];

export default function ServicesV2() {
  return (
    <section className="hv2-services" aria-labelledby="hv2-services-heading">
      <div className="hv2-container">
        <div className="hv2-services-intro">
          <span className="hv2-kicker">Services</span>
          <h2 id="hv2-services-heading">
            Technology Services Built Around <br className="hv2-br-desktop" />
            Growth, Automation, and Scale
          </h2>
          <p>
            SSA Soft brings strategy, design, development, cloud, AI, and digital marketing together under one
            technology service model.
          </p>
        </div>

        <ul className="hv2-services-grid">
          {services.map(({ title, text, href, icon: Icon }) => (
            <li key={title}>
              <Link className="hv2-service-card" href={href}>
                <span className="hv2-service-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="hv2-service-arrow" aria-hidden="true">
                  <ArrowRight size={18} strokeWidth={2.6} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
