import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Next QRIS Shop",
  description: "E-commerce sederhana dengan QRIS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Navbar tetap di atas */}
        <Navbar />

        {/* Main isi fleksibel, dorong footer ke bawah */}
        <main className="flex-grow mx-auto max-w-5xl p-4">
          {children}
        </main>

        {/* Footer selalu di bawah */}
        <footer className="bg-[#0B121F]">
          <div className="mx-auto max-w-5xl p-4 text-sm text-gray-500">
            © {new Date().getFullYear()} Next QRIS Shop
          </div>
        </footer>
      </body>
    </html>
  );
}
