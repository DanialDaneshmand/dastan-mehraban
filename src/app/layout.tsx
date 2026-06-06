import type { Metadata } from "next";
import toast, { Toaster } from "react-hot-toast";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DarkModeProvider } from "@/context/DarkModeContext";
import QueryProvider from "@/providers/ReactQueryProvider";

export const metadata: Metadata = {
  title: "دستان مهربان",
  description: "وب اپلیکیشن دستان مهربان",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={``}>
        <QueryProvider>
          <DarkModeProvider>
            <Toaster />
            {children}
          </DarkModeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
