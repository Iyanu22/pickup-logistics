import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "OnBoarding",
  description: "Ship locally and internationally with Pickup Logistics",
};


export default function OnBoardingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
