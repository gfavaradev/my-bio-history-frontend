import type { NextConfig } from "next";

// Il browser chiama sempre /api/* sullo stesso dominio del frontend e Next.js
// inoltra la richiesta al backend. Così i cookie di autenticazione (access_token,
// refresh_token) vengono salvati sul dominio del frontend: il middleware li vede
// e il browser non li tratta come cookie di terze parti.
// BACKEND_URL è l'origine del backend, senza /api (es. https://my-bh-backend.onrender.com).
if (process.env.VERCEL && !process.env.BACKEND_URL) {
  throw new Error("BACKEND_URL non impostata: senza, il proxy /api punterebbe a localhost.");
}
const backendUrl = (process.env.BACKEND_URL ?? "http://localhost:8080").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },

  async rewrites() {
    // Le route locali (es. /api/email-template/*) hanno la precedenza su questi rewrite.
    return [
      {
        source: "/access",
        destination: "/auth",
      },
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/auth",
        destination: "/access",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
