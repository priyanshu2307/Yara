import Script from "next/script";
import { Suspense } from "react";
import { MetaPageViews } from "./meta-page-views";
import { AD_OPT_OUT_KEY } from "@/lib/ad-opt-out";

/**
 * Optional ad/marketing pixels. Each one loads only when its ID is set in Vercel env vars:
 *   NEXT_PUBLIC_GA_ID          Google Analytics 4 measurement ID, e.g. "G-XXXXXXX"
 *   NEXT_PUBLIC_META_PIXEL_ID  Meta (Facebook/Instagram) Pixel ID, e.g. "1234567890"
 * The Meta Pixel stays off for visitors who opted out (Privacy Policy page) or whose browser sends
 * Global Privacy Control.
 */
export function Tracking() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const meta = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  return (
    <>
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      {meta && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`(function(){try{if(navigator.globalPrivacyControl||localStorage.getItem('${AD_OPT_OUT_KEY}')==='1')return}catch(x){}
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${meta}');fbq('track','PageView');})();`}
        </Script>
      )}
      {meta && (
        <Suspense fallback={null}>
          <MetaPageViews />
        </Suspense>
      )}
    </>
  );
}
