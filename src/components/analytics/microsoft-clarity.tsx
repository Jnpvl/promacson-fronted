"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/routes";

const CLARITY_PROJECT_ID = "100x6grto7k";

const CLARITY_SNIPPET = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`;

function isAdminPath(pathname: string): boolean {
  return pathname === routes.admin.root || pathname.startsWith(`${routes.admin.root}/`);
}

export function MicrosoftClarity() {
  const pathname = usePathname();

  if (isAdminPath(pathname)) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {CLARITY_SNIPPET}
    </Script>
  );
}
