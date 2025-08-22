import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Page() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-4 text-[#A4B1CD] ">Produk Digital</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </>
  );
}
