import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Brief ROI Tracker — Measure content ROI from brief to conversion",
  description: "Track content performance from initial brief through traffic, engagement, and conversions to calculate true content ROI per piece."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6cdd6eaa-acba-481b-a5ea-b118829be621"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
