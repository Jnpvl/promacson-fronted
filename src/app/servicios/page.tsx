import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { ServiceCard } from "@/components/catalog/service-card";
import { PageHeader } from "@/components/ui/page-header";
import { getServices } from "@/lib/services/services.service";
import { routes } from "@/lib/routes";
import { withCanonical } from "@/lib/seo-metadata";
import { absoluteUrl, buildPageJsonLd, homeBreadcrumb, storeRef } from "@/lib/seo-jsonld";

const pageTitle = "Cotización y mayoreo de insumos médicos en Hermosillo | Promacson";
const pageDescription =
  "Cotización y suministro de insumos médicos, mayoreo para clínicas y hospitales, y asesoría de producto en Hermosillo. Promacson Tienda.";

export const metadata: Metadata = withCanonical(routes.services, {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
});

export default async function ServiciosPage() {
  const services = await getServices();

  const jsonLd = buildPageJsonLd({
    type: "WebPage",
    path: routes.services,
    name: pageTitle,
    description: pageDescription,
    breadcrumbs: [homeBreadcrumb(), { name: "Servicios", item: routes.services }],
    extraPageProps:
      services.length === 0
        ? undefined
        : {
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: services.length,
              itemListElement: services.map((service, index) => {
                const url = absoluteUrl(routes.serviceDetail(service.slug));
                return {
                  "@type": "ListItem",
                  position: index + 1,
                  item: {
                    "@type": "Service",
                    "@id": `${url}#service`,
                    name: service.title,
                    description: service.description || service.seoDescription || undefined,
                    url,
                    areaServed: [
                      { "@type": "City", name: "Hermosillo" },
                      { "@type": "State", name: "Sonora" },
                    ],
                    provider: storeRef(),
                  },
                };
              }),
            },
          },
  });

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <PageHeader
          title="Servicios de insumos médicos en Hermosillo"
          subtitle="Cotización, mayoreo, asesoría de producto y un aliado clínico en el mismo domicilio. Elige cómo podemos apoyarte."
        />
        {services.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border bg-surface-muted/50 px-4 py-12 text-center text-sm text-text-muted">
            Por el momento no hay servicios publicados. Para cualquier consulta,{" "}
            <Link href={routes.quote} className="font-medium text-brand-700 hover:underline">
              solicita una cotización
            </Link>
            .
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        )}
      </div>
    </SiteShell>
    </>
  );
}
