import type { Metadata } from "next";
import { Noto_Sans_KR, Outfit } from "next/font/google";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import Script from "next/script";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "ProShot — AI Photo Studio & Professional Headshots",
  description:
    "Generate professional ID photos, passports, business headshots, and custom AI portraits in 5 minutes with auto print sheet formatting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* PayPal JS SDK Script (Sandbox Mode default) */}
        <Script
          src="https://www.paypal.com/sdk/js?client-id=test&currency=USD"
          strategy="lazyOnload"
        />
        {/* Toss Payments JS SDK */}
        <Script
          src="https://js.tosspayments.com/v1/payment"
          strategy="lazyOnload"
        />
      </head>
      <body
        className={`${notoSansKr.variable} ${outfit.variable} font-sans antialiased`}
      >
        <AuthProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
