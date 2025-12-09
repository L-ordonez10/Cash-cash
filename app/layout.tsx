import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://cashcash.com.gt"),
  title: {
    default: "Cash Cash - Préstamos inmediatos por tu vehículo",
    template: "%s | Cash Cash",
  },
  description:
    "Obtén dinero rápido por tu carro. Aprobación en 3 horas, sin récord crediticio. Préstamos inmediatos por tu vehículo en Guatemala.",
  keywords: [
    "prestamos por tu carro",
    "prestamo con vehículo",
    "dinero rápido Guatemala",
    "prestamos inmediatos",
    "sin récord crediticio",
    "Cash Cash",
  ],
  alternates: {
    canonical: "https://cashcash.com.gt",
  },
  openGraph: {
    title: "Cash Cash - Préstamos inmediatos por tu vehículo",
    description:
      "Convierte tu carro en liquidez en pocas horas. Aprobación rápida, sin récord crediticio.",
    url: "https://cashcash.com.gt",
    siteName: "Cash Cash",
    type: "website",
    locale: "es_GT",
    images: [
      {
        url: "/og-cashcash.jpg", // pon aquí tu imagen de preview social
        width: 1200,
        height: 630,
        alt: "Cash Cash - Préstamos inmediatos por tu vehículo",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: "/favicon.ico", // o el favicon que estés usando
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={poppins.variable}>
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

        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
    (function(w,d,s,l,i){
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
