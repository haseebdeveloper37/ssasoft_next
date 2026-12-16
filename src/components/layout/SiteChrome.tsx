"use client";

import { usePathname } from "next/navigation";

/** Shows the public site's header and footer everywhere except the admin dashboard. */
export default function SiteChrome({ header, footer, children }: { header: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  const isAdmin = usePathname()?.startsWith("/admin");
  return (
    <>
      {!isAdmin && header}
      {children}
      {!isAdmin && footer}
    </>
  );
}
