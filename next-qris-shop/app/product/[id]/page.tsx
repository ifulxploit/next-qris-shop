import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { formatIDR } from "@/lib/format";

export default function ProductDetail({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border bg-white">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <div className="mt-4 text-xl font-bold">{formatIDR(product.price)}</div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`/checkout/${product.id}`}
            className="rounded-xl bg-black text-white px-4 py-2"
          >
            Beli Sekarang
          </Link>
          <Link href="/" className="rounded-xl border px-4 py-2">Kembali</Link>
        </div>
      </div>
    </div>
  );
}
