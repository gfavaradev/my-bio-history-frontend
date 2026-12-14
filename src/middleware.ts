import { NextRequest, NextResponse } from "next/server";

const DASHBOARD_BY_ROLE: Record<string, string> = {
  ADMIN: "/dashboard/admin",
  DOCTOR: "/dashboard/doctor",
  PATIENT: "/dashboard/patient",
};

// Legge il ruolo dal payload del JWT senza verificarne la firma: serve solo a scegliere la
// dashboard giusta. L'autorizzazione vera resta al backend, che verifica il token a ogni chiamata.
function getRoleFromToken(token: string | undefined): string | null {
  const payload = token?.split(".")[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const role = JSON.parse(atob(padded))?.role;
    return typeof role === "string" ? role.toUpperCase() : null;
  } catch {
    return null;
  }
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Cookie HttpOnly settati dal backend (arrivano tramite il proxy /api)
  const accessToken = req.cookies.get("access_token")?.value;
  const hasRefreshToken = req.cookies.has("refresh_token");

  if (!accessToken && !hasRefreshToken) {
    return NextResponse.redirect(new URL("/auth", req.url));
  }

  // Ogni ruolo resta nella propria dashboard: un medico su /dashboard/patient riceveva 403
  // da /api/patients/me. Senza access token (solo refresh) il ruolo non è noto e decide il client.
  const home = DASHBOARD_BY_ROLE[getRoleFromToken(accessToken) ?? ""];
  if (home && pathname !== home && !pathname.startsWith(`${home}/`)) {
    return NextResponse.redirect(new URL(home, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/dashboard"],
};
