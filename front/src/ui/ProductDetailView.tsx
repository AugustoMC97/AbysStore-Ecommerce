'use client';
import { useAuth } from '@/context/AuthContext';
import { IProduct } from '@/types/types';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';

const ProductDetailView: React.FC<IProduct> = ({ id, name, image, description, stock, price }) => {
  const router = useRouter();
  const { userData } = useAuth();
  const handleAddToCart = () => {
    if (userData?.token) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const productExist = cart.some((product: IProduct) => product.id === id);
      if (productExist) {
        Swal.fire({
          title: 'Aviso',
          text: 'Este producto ya se encuentra en tu carrito',
          icon: 'warning',
          confirmButtonText: 'Aceptar',
        });
      } else {
        cart.push({
          id,
          name,
          image,
          description,
          stock,
          price,
        });
        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        Swal.fire({
          title: 'Éxito',
          text: 'Producto agregado',
          icon: 'success',
          confirmButtonText: 'Aceptar',
        });
      }
    } else {
      Swal.fire({
        title: 'Inicia sesión',
        text: 'Inicia sesión para agregar el producto',
        icon: 'info',
        confirmButtonText: 'Aceptar',
      });
      router.push('/login');
    }
  };
  return (
    <section className="min-h-full flex items-center justify-center px-4 sm:px-6 py-10">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center">
          <img src={image} alt={`Imagen del producto ${name}`} className="max-h-105 object-contain" />
        </div>

        <div className="flex flex-col gap-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">{name}</h1>

          <p className="text-2xl font-bold text-blue-500">${price}</p>

          {description && <p className="text-gray-600 leading-relaxed">{description}</p>}

          <p className="text-sm text-gray-500">
            Stock disponible: <span className="font-medium text-gray-700">{stock}</span>
          </p>

          <div className="mt-4">
            <button onClick={handleAddToCart} className="w-full sm:w-auto px-8 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition disabled:opacity-50" disabled={stock === 0}>
              {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailView;
