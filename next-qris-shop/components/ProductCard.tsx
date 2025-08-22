import Link from "next/link";
import Image from "next/image";
import { Product } from "@/data/products";
import { formatIDR } from "@/lib/format";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image src={p.image} alt={p.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{p.name}</h3>
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{p.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold">{formatIDR(p.price)}</span>
          <Link
            href={`/product/${p.id}`}
            className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
          >
            Lihat
          </Link>
        </div>
      </div>
    </div>
  );
}
