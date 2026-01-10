import type React from "react";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { AppProvider } from "@/lib/app-context";
import { ReactQueryProvider } from "./providers/react-query-provider";
import { Toaster } from "sonner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pak Wakeel - Find and Consult the Best Lawyers in Pakistan",
  description:
    "Instant consultations with verified lawyers. Find and book the best lawyers across Pakistan. Expert legal advice for Corporate, Family, Property, Criminal and Constitutional Law.",
  keywords: [
    "lawyers Pakistan",
    "legal consultation",
    "Pakistani lawyers",
    "legal services",
    "law firms Pakistan",
    "legal advice",
    "corporate law",
    "family law",
    "property law",
    "criminal law",
    "constitutional law",
    "online legal consultation",
  ],
  authors: [{ name: "Pak Wakeel" }],
  creator: "Pak Wakeel",
  publisher: "Pak Wakeel",
  generator: "Next.js",
  applicationName: "Pak Wakeel",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://pakwakeels.pk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pakwakeels.pk",
    title: "Pak Wakeel - Find and Consult the Best Lawyers in Pakistan",
    description:
      "Instant consultations with verified lawyers. Find and book the best lawyers across Pakistan.",
    siteName: "Pak Wakeel",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pak Wakeel - Legal Consultation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pak Wakeel - Find and Consult the Best Lawyers in Pakistan",
    description:
      "Instant consultations with verified lawyers. Find and book the best lawyers across Pakistan.",
    images: ["/og-image.png"],
    creator: "@pakwakeel",
  },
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
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
  verification: {
    google: "", // Add Google Search Console verification code here
    yandex: "", // Add Yandex verification code here if needed
    yahoo: "", // Add Yahoo verification code here if needed
  },
};

function AppContent({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <ReactQueryProvider>
        <Toaster richColors />
        {children}
      </ReactQueryProvider>
    </AppProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />

        {/* Facebook Pixel */}
        <script async src="/js/pixal.js" />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1907665513143600&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Facebook Pixel */}

        {/* Microsoft Clarity */}
        <script async src="/js/clarity.js" />
        {/* Microsoft Clarity */}
      </head>
      <body className={poppins.className}>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          }
        >
          <AppContent>{children}</AppContent>
        </Suspense>
      </body>
    </html>
  );
}
