import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

const BASE_URL = "https://viraj2722.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Viraj Walavalkar | Full Stack Developer & Software Engineer",
    template: "%s | Viraj Walavalkar",
  },
  description:
    "Viraj Walavalkar is a Full Stack Developer and Computer Engineering Graduate specializing in React, Next.js, Node.js, and AWS cloud integration. Building scalable web apps, AI platforms, and real-world products.",
  keywords: [
    "Viraj Walavalkar",
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "AWS",
    "Portfolio",
    "Computer Engineering",
    "Web Developer India",
    "AI Developer",
    "Blockchain Developer",
  ],
  authors: [{ name: "Viraj Walavalkar", url: BASE_URL }],
  creator: "Viraj Walavalkar",
  publisher: "Viraj Walavalkar",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Viraj Walavalkar Portfolio",
    title: "Viraj Walavalkar | Full Stack Developer & Software Engineer",
    description:
      "Full Stack Developer specializing in React, Next.js, Node.js and AWS. Building scalable web apps, AI platforms, and real-world products.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Viraj Walavalkar — Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Viraj Walavalkar | Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Next.js, Node.js and AWS. Building scalable web apps, AI platforms, and real-world products.",
    images: ["/og-image.png"],
    creator: "@WalavalkarViraj",
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  verification: {
    // Add your Google Search Console verification token here when available
    // google: "your-google-verification-token",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Viraj Walavalkar",
  url: BASE_URL,
  email: "virajwalavalkar90982@gmail.com",
  jobTitle: "Full Stack Developer",
  description:
    "Computer Engineering Graduate and Full Stack Developer specializing in React, Next.js, Node.js, AWS, and AI integration.",
  sameAs: [
    "https://github.com/Viraj2722",
    "https://www.linkedin.com/in/viraj-walavalkar",
    "http://x.com/WalavalkarViraj",
    "https://instagram.com/_viiiraj_",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Python",
    "AWS",
    "Full Stack Development",
    "AI Development",
    "Blockchain",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Instrument+Serif:ital@1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}