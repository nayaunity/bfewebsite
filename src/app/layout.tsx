import type { Metadata } from "next";
import { Playfair_Display, Inter, Dancing_Script, Poppins } from "next/font/google";
import { SessionProvider } from "@/providers/SessionProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import JsonLd from "@/components/JsonLd";
import SiteFrame from "@/components/studio/SiteFrame";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.theblackfemaleengineer.com"),
  title: "The Black Female Engineer | Build Skills, Wealth & Freedom with AI",
  description:
    "Join 350K+ people building skills, earning more, and creating freedom with AI. Free resources, tools, and a community to help you level up.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "The Black Female Engineer",
    title: "The Black Female Engineer | Build Skills, Wealth & Freedom with AI",
    description:
      "Join 350K+ people building skills, earning more, and creating freedom with AI. Free resources, tools, and a community to help you level up.",
    images: [{ url: "/images/bfeimage2.png", alt: "The Black Female Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Black Female Engineer | Build Skills, Wealth & Freedom with AI",
    description:
      "Join 350K+ people building skills, earning more, and creating freedom with AI. Free resources, tools, and a community to help you level up.",
    images: ["/images/bfeimage2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${inter.variable} ${dancingScript.variable} ${poppins.variable} antialiased`} suppressHydrationWarning>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://www.theblackfemaleengineer.com/#organization",
                name: "The Black Female Engineer",
                url: "https://www.theblackfemaleengineer.com",
                logo: "https://www.theblackfemaleengineer.com/images/bfeimage2.png",
                description:
                  "Join 350K+ people building skills, earning more, and creating freedom with AI. Free resources, tools, and a community to help you level up.",
                sameAs: [
                  "https://www.instagram.com/theblackfemaleengineer",
                  "https://www.linkedin.com/in/theblackfemaleengineer",
                  "https://www.youtube.com/@theblackfemaleengineer",
                  "https://www.tiktok.com/@theblackfemaleengineer",
                ],
              },
              {
                "@type": "WebSite",
                "@id": "https://www.theblackfemaleengineer.com/#website",
                name: "The Black Female Engineer",
                url: "https://www.theblackfemaleengineer.com",
                publisher: {
                  "@id": "https://www.theblackfemaleengineer.com/#organization",
                },
              },
            ],
          }}
        />
        <ThemeProvider>
          <SessionProvider><SiteFrame>{children}</SiteFrame></SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
