import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrowserCheck — Test Site Compatibility Across All Browsers",
  description: "Automated testing service that checks if Cloudflare or other services block non-mainstream browsers. Detect blocking and degraded experiences instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d9baffbb-f3ca-4c8b-9455-53abb89805ba"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
