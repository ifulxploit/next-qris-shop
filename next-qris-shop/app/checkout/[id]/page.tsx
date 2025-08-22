import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import QrBox from "@/components/QrBox";
import { formatIDR } from "@/lib/format";

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();

  // Payload sederhana untuk di-encode ke QR (dummy)
  const orderId = `INV-${product.id}-${Date.now()}`;
  const payload = JSON.stringify({
    gateway: "DUMMY_QRIS",
    orderId,
    productId: product.id,
    amount: product.price,
  });

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-3">Checkout</h1>
      <div className="rounded-2xl border bg-[#0B121F] p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">{product.name}</div>
            <div className="text-sm text-gray-600">Jumlah: 1</div>
          </div>
          <div className="font-bold">{formatIDR(product.price)}</div>
        </div>
        <hr className="my-4" />
        <h2 className="font-semibold mb-2">QRIS (dummy)</h2>
        <QrBox value={payload} />
      </div>

      <div className="mt-6 flex gap-3">
        <Link href={`/thank-you?order=${orderId}`} className="rounded-xl bg-black text-white px-4 py-2">
          Saya sudah bayar (simulasi)
        </Link>
        <Link href={`/product/${product.id}`} className="rounded-xl border px-4 py-2">
          Kembali
        </Link>
      </div>
    </div>
  );
}
