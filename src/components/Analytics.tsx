"use client";

import Script from "next/script";
import { useEffect } from "react";

export function Analytics() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
      .map((key) => (params.get(key) ? `${key}=${params.get(key)}` : ""))
      .filter(Boolean)
      .join("&");
    if (utm) sessionStorage.setItem("utm", utm);
    if (!sessionStorage.getItem("landingPage")) {
      sessionStorage.setItem("landingPage", window.location.pathname);
    }

    const onLead = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      window.dispatchEvent(new CustomEvent("fencingau:conversion", { detail }));
      const dataLayer = (window as Window & { dataLayer?: unknown[] }).dataLayer;
      dataLayer?.push({ event: "generate_lead", service: detail?.service });
    };
    window.addEventListener("fencingau:lead", onLead);
    return () => window.removeEventListener("fencingau:lead", onLead);
  }, []);

  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!gtm && !ga) return null;

  return (
    <>
      {gtm ? (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':Date.now(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
        </Script>
      ) : null}
      {ga ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config','${ga}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}
