import { getProductByID } from '@/services/productService';
import { IProductDetailPageProps } from '@/types/propTypes';
import ProductDetailView from '@/ui/ProductDetailView';

const ProductDetailPage: React.FC<IProductDetailPageProps> = async ({ params }) => {
  const { productID } = await params;
  const productDetail = await getProductByID(productID);
  return <ProductDetailView {...productDetail} />;
};

export default ProductDetailPage;
