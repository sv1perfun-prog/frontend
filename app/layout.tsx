import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Providers from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Big Tech",
  description: "Online store built on microservices",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <SiteHeader />
          <main className="container">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
