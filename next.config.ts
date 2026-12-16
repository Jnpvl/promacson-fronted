import type { NextConfig } from "next";

const apiUrl =
  process.env.API_URL?.trim() ||
  process.env.NEXT_PUBLIC_API_URL?.trim() ||
  (process.env.NODE_ENV === "development" ? "http://localhost:4000" : undefined);

function uploadRemotePattern(url: string): {
  protocol: "http" | "https";
  hostname: string;
  port?: string;
  pathname: string;
} {
  const parsed = new URL(url);
  const protocol = parsed.protocol === "http:" ? "http" : "https";
  return {
    protocol,
    hostname: parsed.hostname,
    ...(parsed.port ? { port: parsed.port } : {}),
    pathname: "/uploads/**",
  };
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: apiUrl ? [uploadRemotePattern(apiUrl)] : [],
    minimumCacheTTL: 60,
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/admin", headers: noindex },
      { source: "/admin/:path*", headers: noindex },
    ];
  },
  async rewrites() {
    if (!apiUrl) return [];
    return [
      {
        source: "/uploads/:path*",
        destination: `${apiUrl.replace(/\/$/, "")}/uploads/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.promacsontienda.com" }],
        destination: "https://promacsontienda.com/:path*",
        permanent: true,
      },
      {
        source: "/categorias",
        destination: "/catalogo",
        permanent: true,
      },
      {
        source: "/categorias/:slug",
        destination: "/catalogo/:slug",
        permanent: true,
      },
      {
        source: "/contacto",
        destination: "/cotizacion",
        permanent: true,
      },
      {
        source: "/area-comercial",
        destination: "/mayoreo",
        permanent: true,
      },
      {
        source: "/proveedor",
        destination: "/mayoreo",
        permanent: true,
      },
      {
        source: "/producto/baston-con-asiento-plegable",
        destination: "/catalogo/ortopedia-y-soportes",
        permanent: true,
      },
      {
        source: "/producto/media-jobst-relief-rodilla-con-punta-15-20",
        destination: "/producto/media-jobst-ultrasheer-rodilla-15-20",
        permanent: true,
      },
      {
        source: "/producto/media-jobst-relief-rodilla-sin-punta-15-20",
        destination: "/catalogo/medias-de-compresion",
        permanent: true,
      },
      {
        source: "/producto/colchon-presion-alterna",
        destination: "/producto/colchon-presion-alterna-burbujas-handy-cc01",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
