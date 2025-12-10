import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"
import Head from "next/head"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://cashcash.com.gt"),
  authors:[{ name: "Bold GT" }],
  title: {
    default: "Préstamos por tu vehículo en Guatemala | Cash Cash",
    template: "%s | Cash Cash",
  },
  publisher: "Cash Cash",
  description:
    "Obtén dinero rápido por tu carro en Guatemala. Aprobación en 3 horas, sin récord crediticio. Préstamos inmediatos sobre tu vehículo, sin papeleo complicado.",
  keywords: [
    "prestamos por tu carro guatemala",
    "prestamo con vehículo guatemala",
    "dinero rápido por tu carro",
    "prestamos inmediatos guatemala",
    "empeño de carros guatemala",
    "prestamo con papeles del carro",
    "sin récord crediticio",
    "dinero urgente guatemala",
    "cash cash",
  ],
  alternates: {
    canonical: "https://cashcash.com.gt",
  },
  openGraph: {
    title: "Préstamos por tu vehículo en Guatemala | Cash Cash",
    description:
      "Convierte tu carro en liquidez hoy mismo. Aprobación en solo 3 horas. Sin récord crediticio. Préstamos inmediatos y sin trámites complicados.",
    url: "https://cashcash.com.gt",
    siteName: "Cash Cash",
    type: "website",
    locale: "es_GT",
    images: [
      {
        url: "/imagenes/banner.webp",
        width: 1200,
        height: 630,
        alt: "Préstamos inmediatos por tu vehículo en Guatemala - Cash Cash",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/Logo.svg",
    apple: "/Logo.svg",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={poppins.variable}>
      <Head>
        <meta name="google-site-verification" content="0bttB-k6E07YCy4idEW6A8nwsGvmpL-NgsDXwD99664" />
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N97B6DBB');
          `}
        </Script>
        
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "FinancialService",
            "name": "Cash Cash",
            "image": "https://cashcash.com.gt/imagenes/banner.webp",
            "url": "https://cashcash.com.gt",
            "telephone": "+50222274546",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Calzada Atanasio Tzul 19-97",
              "addressLocality": "Zona 12",
              "addressRegion": "Guatemala",
              "addressCountry": "GT"
            },
            "description": "Préstamos inmediatos por tu vehículo en Guatemala. Aprobación en 3 horas, sin récord crediticio y sin papeleo complicado.",
            "areaServed": "Guatemala",
            "serviceType": "Préstamos por vehículo",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "GTQ",
              "availability": "https://schema.org/InStock"
            }
          }`}
        </script>
      </Head>
      <body className="font-sans antialiased">

          {/* Google Analytics (GA4) */}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-SNLZFM0LBB"
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-SNLZFM0LBB');
            `}
          </Script>

        {/* GTM noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N97B6DBB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {children}
        <Analytics />
      </body>
    </html>
  )
}
