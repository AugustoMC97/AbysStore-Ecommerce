import { getProductsDB } from '@/services/productService';
import Card from './Card';
import Link from 'next/link';

const CardList = async () => {
  const productsDB = await getProductsDB();

  return (
    <div className="relative">
      <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
        {productsDB.map((product) => (
          <Link href={`/product/${product.id}`} key={product.id} className="snap-start shrink-0">
            <Card {...product} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CardList;
