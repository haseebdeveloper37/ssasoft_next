"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/lib/nav";
// Routes that use the full-width (edge-to-edge) header bar.
const FULL_WIDTH_ROUTES = ["/", "/about-us", "/contact-us", "/careers", "/blog", "/case-studies"];
// Sections whose floating header pins to the top as a full-width bar once the page scrolls.
const PINNED_HEADER_ROUTES = ["/services/"];
export default function Header() {
  const pathname = usePathname() ?? "";
  const fullWidth = FULL_WIDTH_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"));
  // Menu hrefs end with "/" (trailingSlash), so compare against the path in the same form.
  const current = pathname.endsWith("/") ? pathname : pathname + "/";
  const isPage = (href: string) => current === href;
  const inSection = (href: string) => current.startsWith(href);
  const currentCat = services.findIndex((c) => inSection(c.href));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(currentCat, 0));
  const [mobile, setMobile] = useState(false);
  const pinsOnScroll = !fullWidth && PINNED_HEADER_ROUTES.some((r) => current.startsWith(r));
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    if (!pinsOnScroll) { setPinned(false); return; }
    const onScroll = () => setPinned(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pinsOnScroll]);
  // After navigating, the mega menu opens on the category of the current page.
  useEffect(() => { setActive(Math.max(currentCat, 0)); }, [currentCat]);
  const cat = services[active];
  const title = cat.label.toUpperCase() + (/SERVICES/i.test(cat.label) ? "" : " SERVICES");
  const cls = (base: string, ...flags: [boolean, string][]) =>
    [base, ...flags.filter(([on]) => on).map(([, c]) => c)].join(" ");
  const servicesOn = open || inSection("/services/");
  // Each time the mega menu opens it starts on the current page's category (or the first one), not the last one hovered.
  const openMenu = () => {
    if (!open) setActive(Math.max(currentCat, 0));
    setOpen(true);
  };
  return (
    <header className={"hdr" + (fullWidth || pinned ? " hdr--full" : "") + (pinned ? " hdr--pinned" : "")} onMouseLeave={() => setOpen(false)}>
      <div className="hdr-bar">
        <Link href="/" className="hdr-logo"><Image src="/images/ssasoft-logo.webp" width={100} height={47} alt="SSA Soft" /></Link>
        <nav className="hdr-nav" aria-label="Main">
          <div className="hdr-services" onMouseEnter={openMenu}>
            <Link className={cls("hdr-link", [servicesOn, "on"])} href="/services/" onClick={() => setOpen(false)}
              aria-current={isPage("/services/") ? "page" : undefined}>Services</Link>
            <button className={cls("hdr-link", [servicesOn, "on"])} onClick={() => (open ? setOpen(false) : openMenu())} aria-expanded={open} aria-label="Show services menu">
              <ChevronDown size={14} fill="currentColor" />
            </button>
          </div>
          <Link className={cls("hdr-link", [inSection("/about-us/"), "on"])} href="/about-us/" onMouseEnter={() => setOpen(false)}
            aria-current={isPage("/about-us/") ? "page" : undefined}>About Us</Link>
          <Link className={cls("hdr-link", [inSection("/case-studies/"), "on"])} href="/case-studies/" onMouseEnter={() => setOpen(false)}
            aria-current={isPage("/case-studies/") ? "page" : undefined}>Case Studies</Link>
          <Link className={cls("hdr-link", [inSection("/careers/"), "on"])} href="/careers/" onMouseEnter={() => setOpen(false)}
            aria-current={isPage("/careers/") ? "page" : undefined}>Careers</Link>
          <Link className={cls("hdr-link", [inSection("/blog/"), "on"])} href="/blog/" onMouseEnter={() => setOpen(false)}
            aria-current={isPage("/blog/") ? "page" : undefined}>Blog</Link>
        </nav>
        <Link href="/contact-us/" className="btn-contact">Contact Us <ArrowRight size={18} /></Link>
        <button className="hdr-burger" aria-label="Menu" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="mega" onMouseEnter={() => setOpen(true)}>
          <div className="mega-left">
            <h2><Link href="/services/" className={cls("", [isPage("/services/"), "is-current"])} onClick={() => setOpen(false)}>SERVICES</Link></h2>
            {services.map((c, i) => (
              <Link key={c.href} href={c.href} onMouseEnter={() => setActive(i)} onClick={() => setOpen(false)}
                className={cls("mega-tab", [i === active, "on"], [i === currentCat, "is-current"])}
                aria-current={isPage(c.href) ? "page" : undefined}>
                {/* Icons copied from the live mega menu; the blue one shows while the tab is selected. */}
                <img className="mega-ico" src={c.icon} alt="" width={20} height={20} />
                <img className="mega-ico mega-ico--on" src={c.activeIcon} alt="" width={20} height={20} />
                <span>{c.label}</span>
              </Link>
            ))}
          </div>
          <div className="mega-right">
            <h2><Link href={cat.href} className={cls("", [isPage(cat.href), "is-current"])} onClick={() => setOpen(false)}>{title}</Link></h2>
            {/* Filled column by column like the live menu: up to 6 items down the first column, the rest in the
                second. Two separate lists, so a long name wrapping in one column doesn't leave a gap in the other. */}
            <div className="mega-grid">
              {[cat.items.slice(0, 6), cat.items.slice(6)].filter((col) => col.length > 0).map((col, ci) => (
                <ul key={ci} className="mega-col">
                  {col.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} className={cls("", [isPage(it.href), "is-current"])} onClick={() => setOpen(false)}
                        aria-current={isPage(it.href) ? "page" : undefined}>
                        {/* The blue "-hover" copy of each icon shows on hover and for the current page. */}
                        <img className="mega-ico" src={it.icon} alt="" width={18} height={18} />
                        <img className="mega-ico mega-ico--hover" src={it.icon.replace(/\.svg$/, "-hover.svg")} alt="" width={18} height={18} />
                        <span>{it.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
            <hr />
          </div>
        </div>
      )}
      {mobile && (
        <div className="mob">
          <Link href="/services/" className={cls("", [isPage("/services/"), "is-current"])} onClick={() => setMobile(false)}>All Services</Link>
          {services.map((c, i) => (<details key={c.href} open={i === currentCat || undefined}>
            <summary className={cls("", [i === currentCat, "is-current"])}>{c.label}</summary>
            {c.items.map((it) => <Link key={it.href} href={it.href} className={cls("", [isPage(it.href), "is-current"])}
              aria-current={isPage(it.href) ? "page" : undefined} onClick={() => setMobile(false)}>{it.label}</Link>)}</details>))}
          <Link href="/about-us/" className={cls("", [inSection("/about-us/"), "is-current"])} onClick={() => setMobile(false)}>About Us</Link>
          <Link href="/case-studies/" className={cls("", [inSection("/case-studies/"), "is-current"])} onClick={() => setMobile(false)}>Case Studies</Link>
          <Link href="/careers/" className={cls("", [inSection("/careers/"), "is-current"])} onClick={() => setMobile(false)}>Careers</Link>
          <Link href="/blog/" className={cls("", [inSection("/blog/"), "is-current"])} onClick={() => setMobile(false)}>Blog</Link>
          <Link href="/contact-us/" className={cls("", [inSection("/contact-us/"), "is-current"])} onClick={() => setMobile(false)}>Contact Us</Link>
        </div>
      )}
    </header>
  );
}
