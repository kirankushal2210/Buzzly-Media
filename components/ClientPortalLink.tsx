"use client";

import { usePathname } from "next/navigation";
import Link from "@/components/Link";

/**
 * The client portal is only offered inside the Clients section, and only once it has real sign-in.
 * Until then /portal is a demo with sample data, so the Client Login links stay hidden.
 * Set this to true when client accounts with real sign-in go live (see the TODO in app/portal/login/page.tsx).
 */
export const CLIENT_PORTAL_LIVE = false;

export function useInClientsSection() {
  const pathname = usePathname() ?? "";
  return pathname === "/clients" || pathname.startsWith("/clients/");
}

export function ClientPortalLink({ className, children, onClick }: { className: string; children: React.ReactNode; onClick?: () => void }) {
  const inClients = useInClientsSection();
  if (!CLIENT_PORTAL_LIVE || !inClients) return null;
  return <Link className={className} href="/portal/login" onClick={onClick}>{children}</Link>;
}
