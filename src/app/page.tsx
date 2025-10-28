import { Header } from '@/components/header';
import { ProductGrid } from '@/components/product-grid';
import { products } from '@/lib/products';

export default function Home() {
  return (
    <main className="min-h-screen bg-background pb-16">
      <Header />
      <ProductGrid products={products} />
    </main>
  );
}
