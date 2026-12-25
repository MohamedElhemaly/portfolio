import type { Metadata } from "next";
import { gabarito, onest, alexandria } from "./fonts";
import "./globals.css";
import Nav from "@/components/Nav";
import Smooth from "@/components/Smooth";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Mohamed Elhemaly — Cybersecurity & Infrastructure Engineer",
  description:
    "Cybersecurity and infrastructure engineer in Damanhur. I keep a lab online, then look for what could take it down.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${gabarito.variable} ${onest.variable} ${alexandria.variable}`}
    >
      <body>
        <a className="skip" href="#work">
          Skip to the work
        </a>
        <Nav />
        <main>{children}</main>
        <Contact />
        <Smooth />
      </body>
    </html>
  );
}
