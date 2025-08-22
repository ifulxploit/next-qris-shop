// app/layout.tsx
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Next QRIS Shop",
  description: "E-commerce sederhana dengan QRIS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <nav className="mx-auto max-w-5xl flex items-center justify-between p-4">
            <Link href="/" className="text-xl font-bold">Next QRIS Shop</Link>
            <div className="text-sm text-gray-500">Belajar 7 Hari</div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl p-4">{children}</main>
        <footer className="mt-12 border-t bg-white">
          <div className="mx-auto max-w-5xl p-4 text-sm text-gray-500">
            © {new Date().getFullYear()} Next QRIS Shop
          </div>
        </footer>
      </body>
    </html>
  );
}
