import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CTA } from "@/components/Blocks";
import { SITE } from "@/lib/data";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Dispenso Digital Agency | Business & Digital Solutions",
    template: "%s | Dispenso Digital Agency",
  },
  description:
    "Dispenso Digital Agency offers e-commerce, import, export, logistics, sourcing support and web development, with clear communication at every step.",
  openGraph: {
    title: "Dispenso Digital Agency",
    description: "Practical business and digital solutions.",
    images: ["/logo.png"],
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <CTA />
        <Footer />
      </body>
    </html>
  );
}