import type { Metadata } from "next";
import { Chivo, Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CinematicCursor from "@/components/CinematicCursor";

const chivo = Chivo({
  variable: "--font-chivo",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agência ALT | Cinematic Disruption",
  description: "Web Estúdio Premium de Marketing & Audiovisual. Não geramos cliques. Criamos desejo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className="dark"
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${chivo.variable} ${geist.variable} ${jetbrainsMono.variable} bg-background text-on-surface antialiased overflow-x-hidden`}>
        {children}
        <CinematicCursor />
      </body>
    </html>
  );
}

