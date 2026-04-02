import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LogisticsPro",
  description: "Ship locally and internationally with LogisticsPro",
  icons: "/icons/favicon.svg"
};
import "./globals.css";
import Navbar from "@/components/Navbar";
// import SignupPage from "@/components/auth/SignupPage";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Navbar />
        {/* <SignupPage /> */}

        {children}
      </body>
    </html>
  );
}
