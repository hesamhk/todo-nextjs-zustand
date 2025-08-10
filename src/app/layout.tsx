import "./globals.css";
import { Figtree } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "./_components/header/header";
import { Providers } from "./providers";
import { Notification } from "./_components/notification/notification";

const figtree = Figtree({
  display: "swap",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-figtree",
});

const yekanbakh = localFont({
  src: [
    {
      path: "../../public/fonts/yekanbakh/YekanBakh-Thin.woff2",
      weight: "100",
      style: "normall",
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakh-Light.woff2",
      weight: "300",
      style: "normall",
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakh-Regular.woff2",
      weight: "400",
      style: "normall",
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakh-SemiBold.woff2",
      weight: "600",
      style: "normall",
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakh-Bold.woff2",
      weight: "700",
      style: "normall",
    },
    {
      path: "../../public/fonts/yekanbakh/YekanBakh-Black.woff2",
      weight: "900",
      style: "normall",
    },
  ],
  variable: "--font-yekanbakh",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${figtree.variable} ${yekanbakh.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`min-h-screen flex flex-col bg-base-300 text-base-content dark:bg-dark-base-300 dark:text-dark-base-content`}
      >
        <Notification />
        <Providers>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
