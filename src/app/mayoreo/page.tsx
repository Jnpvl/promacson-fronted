import type { Metadata } from "next";
import { WholesaleForm } from "@/components/mayoreo/wholesale-form";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHeader } from "@/components/ui/page-header";
import { routes } from "@/lib/routes";
import { withCanonical } from "@/lib/seo-metadata";
import { absoluteUrl, buildPageJsonLd, homeBreadcrumb, storeRef } from "@/lib/seo-jsonld";

const pageTitle = "Insumos médicos por mayoreo en Hermosillo | Promacson Tienda";
const pageDescription =
  "Insumos médicos y material de curación por volumen para hospitales, clínicas y distribuidores en Hermosillo y Sonora. Pide tu cotización.";

export const metadata: Metadata = withCanonical(routes.wholesale, {
  title: pageTitle,
  description: pageDescription,
});

const jsonLd = buildPageJsonLd({
  type: "WebPage",
  path: routes.wholesale,
  name: pageTitle,
  description: pageDescription,
  breadcrumbs: [homeBreadcrumb(), { name: "Mayoreo", item: routes.wholesale }],
  extraPageProps: { publisher: storeRef() },
  extraNodes: [
    {
      "@type": "Service",
      "@id": `${absoluteUrl(routes.wholesale)}#service`,
      name: "Venta de insumos médicos por mayoreo",
      url: absoluteUrl(routes.wholesale),
      serviceType: "Venta de insumos médicos por mayoreo",
      areaServed: { "@type": "State", name: "Sonora" },
      provider: storeRef(),
    },
  ],
});

export default function MayoreoPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <SiteShell>
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
        <PageHeader
          title="Insumos médicos por mayoreo"
          subtitle="Para clínicas, hospitales y distribuidores que abastecen por volumen. Un vendedor te atiende con precios, contratos y logística a tu medida."
        />
        <WholesaleForm />
      </div>
    </SiteShell>
    </>
  );
}
