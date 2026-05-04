import { getProductsDB } from '@/services/productService';
import Card from './Card';
import Link from 'next/link';

const ProductsList = async () => {
  const productsDB = await getProductsDB();

  return (
    <section className="min-h-full flex items-center justify-center px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
        {productsDB.map((product) => (
          <Link href={`/product/${product.id}`} key={product.id} className="group">
            <Card {...product} />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProductsList;
