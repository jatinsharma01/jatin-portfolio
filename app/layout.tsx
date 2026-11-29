import type { Metadata } from "next";
import { Header, Footer } from "./site-chrome";
import ScrollReveal from "./scroll-reveal";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jatin Sharma — Full Stack & Mobile Developer", template: "%s — Jatin Sharma" },
  description: "Selected software projects by Jatin Sharma, a full-stack and mobile developer based in Chandigarh, India.",
  icons: { icon: "/jatin-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-motion="full"><body>
    <div className="scroll-progress" aria-hidden="true" />
    <a className="skip-link" href="#page-content">Skip to content</a>
    <Header />
    <div id="page-content">{children}</div>
    <Footer />
    <ScrollReveal />
    <Analytics />
  </body></html>;
}
