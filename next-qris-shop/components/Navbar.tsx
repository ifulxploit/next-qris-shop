"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/#produk", label: "Produk" },
    { href: "/thank-you", label: "Thank You" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B121F]">
      <nav className="mx-auto max-w-5xl flex items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold text-[#A4B1CD]">
          Next QRIS Shop
        </Link>
        <ul className="flex gap-4 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`px-2 py-1 transition-colors ${
                  pathname === l.href
                    ? "text-[#9FEF00]" // warna hijau neon untuk halaman aktif
                    : "text-[#A4B1CD] hover:text-[#9FEF00]"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
