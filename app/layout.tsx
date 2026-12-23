import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const iranSans = localFont({
  src: [
    { path: "./fonts/IRANSansWeb.woff2", weight: "400", style: "normal" },
    {
      path: "./fonts/IRANSansWeb_Medium.woff2",
      weight: "500",
      style: "normal",
    },
    { path: "./fonts/IRANSansWeb_Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-iransans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "برنامه‌ریزی تولید | بلو باتل",
  description: "مدیریت ترتیب وظایف تولید، وابستگی‌ها و زمان‌بندی کارگاه‌ها",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#04070d",
};

const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('production-theme')==='light'?'light':'dark'}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={iranSans.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
