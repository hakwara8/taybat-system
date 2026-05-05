import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import DarkModeToggle from "./components/DarkModeToggle";

const cairo = Cairo({ subsets: ["arabic"] });

export const metadata: Metadata = {
  title: "نظام الطيبات | الدكتور ضياء العوضي",
  description: "النظام الصحي المتكامل للدكتور ضياء العوضي - قواعد ذهبية، تمارين، وتغذية",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <div className="fixed top-4 left-4 z-50">
          <DarkModeToggle />
        </div>
        {children}
      </body>
    </html>
  );
}