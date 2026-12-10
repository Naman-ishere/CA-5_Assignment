import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/Inter-Regular.woff2", display: "swap"} )
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={inter.className} lang="en">
      <body>{children}</body>
    </html>
  );
}
