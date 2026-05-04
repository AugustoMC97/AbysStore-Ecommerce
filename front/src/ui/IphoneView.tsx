import { getProductsDB } from '@/services/productService';
import Card from '../components/Card';
import Link from 'next/link';

const ProductsIpad = async () => {
  const productsDB = await getProductsDB();

  const iphoneProducts = productsDB.filter((product) => product.name.toLowerCase().includes('iphone'));

  return (
    <section className="min-h-full flex items-center justify-center px-4 py-10">
      <div className="max-w-7xl w-full">
        <div className="flex gap-8 justify-items-center ">
          {iphoneProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="w-full max-w-65">
              <Card {...product} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsIpad;
