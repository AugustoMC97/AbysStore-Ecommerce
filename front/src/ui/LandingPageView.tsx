import { getProductsDB } from '@/services/productService';
import Card from '@/components/Card';
import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';

const HomePageView = async () => {
  const products = await getProductsDB();

  const featuredProducts = products.slice(0, 4);

  return (
    <main className="flex flex-col">
      <HeroCarousel images={['/banners/banner-1.webp', '/banners/banner-3.webp', '/banners/banner-2.webp']} />

      <section className="w-full flex justify-center px-4 py-12 bg-white">
        <div className="max-w-7xl w-full">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Productos Destacados</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="w-full max-w-65">
                <Card {...product} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePageView;
