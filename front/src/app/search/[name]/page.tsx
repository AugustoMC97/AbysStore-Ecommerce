import Card from '@/components/Card';
import { getProductByName } from '@/services/productService';
import Link from 'next/link';

const SearchPage = async ({ params }: { params: { name: string } }) => {
  const { name } = await params;
  const products = await getProductByName(name);

  return (
    <div className="max-w-7xl mx-auto px-4 my-12  flex items-center justify-center">
      <div
        className={`
      grid gap-6
      ${products.length === 1 ? 'grid-cols-1' : ''}
      ${products.length === 2 ? 'grid-cols-2' : ''}
      ${products.length === 3 ? 'grid-cols-3' : ''}
      ${products.length >= 4 ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : ''}
    `}
      >
        {products.map((product) => {
          return (
            <Link key={product.id} href={`/product/${product.id}`} className="w-full max-w-xs mx-auto">
              <Card {...product} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SearchPage;
