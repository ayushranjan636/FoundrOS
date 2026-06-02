import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { TAGLINE } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://foundros.com"),
  title: {
    default: `FoundrOS — ${TAGLINE}`,
    template: "%s — FoundrOS",
  },
  description: `${TAGLINE}. Create AI employees that think, collaborate, communicate, and execute work just like a real startup team.`,
  keywords: [
    "AI employees",
    "AI workforce",
    "AI company",
    "startup automation",
    "FoundrOS",
  ],
  openGraph: {
    title: `FoundrOS — ${TAGLINE}`,
    description: `${TAGLINE}. FoundrOS lets you create AI employees that operate 24/7.`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
