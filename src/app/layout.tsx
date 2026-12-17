import type { Metadata, Viewport } from "next";
import { Anek_Latin, Anek_Malayalam } from "next/font/google";
import "./globals.css";
import { site } from "@/content/profile";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Nav } from "@/components/ui/Nav";

const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin"], axes: ["wdth"] });
/** Only for the name in the footer, so it is not preloaded. */
const anekMl = Anek_Malayalam({ variable: "--font-anek-ml", subsets: ["malayalam"], weight: "700", preload: false });

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.role}`, template: `%s by ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  verification: { google: site.googleVerification },
  alternates: { canonical: "./" },
  openGraph: {
    title: `${site.name}, ${site.role}`,
    siteName: site.name,
    url: "./",
    locale: "en_IN",
    description: site.description,
    type: "website",
    images: [{ url: "/preview.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  metadataBase: new URL(site.url),
};

export const viewport: Viewport = { themeColor: "#10291d" };

/** A link to a section, a refresh or the back button needs real heights at once, to land in the right place. */
const landing = `if(location.hash||performance.getEntriesByType("navigation")[0]?.type!=="navigate")document.documentElement.dataset.ready=""`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${anekMl.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: landing }} />
      </head>
      <body className="min-h-svh">
        <SmoothScroll>
          <Nav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
