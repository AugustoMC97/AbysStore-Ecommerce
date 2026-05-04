'use client';

import { useAuth } from '@/context/AuthContext';
import { createOrder } from '@/services/ordersService';
import { IProduct } from '@/types/types';
import { useEffect, useState } from 'react';

const CartView = () => {
  const { userData } = useAuth();
  const [cart, setCart] = useState<IProduct[]>([]);
  const [totalCart, setTotalCart] = useState<number>(0);

  const calculateTotal = (products: IProduct[]) => {
    const total = products.reduce((acc, product) => acc + product.price, 0);
    setTotalCart(total);
  };

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (storedCart.length) {
      setCart(storedCart);
      calculateTotal(storedCart);
    }
  }, []);

  const handleRemoveProduct = (id: number) => {
    const updatedCart = cart.filter((product) => product.id !== id);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));
    calculateTotal(updatedCart);
  };

  const handleCheckout = async () => {
    if (userData?.token && cart.length) {
      const idProducts = cart.map((product) => product.id);
      await createOrder(userData.token, idProducts);
      localStorage.setItem('cart', '[]');
      window.dispatchEvent(new Event('cartUpdated'));
      setCart([]);
      setTotalCart(0);
    }
  };

  return (
    <section className="w-full min-h-full flex items-center justify-center bg-gray-50 px-4 py-6 lg:py-10">
      <div className="w-full max-w-5xl">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-6 text-center">Carrito de compras</h2>

            {cart.length ? (
              <div className="space-y-4">
                {cart.map((product) => (
                  <div key={product.id} className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                    <p className="text-sm font-medium text-gray-800 flex-1">{product.name}</p>

                    <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">${product.price}</p>

                    <button onClick={() => handleRemoveProduct(product.id)} className="px-3 py-1.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition">
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center">
                <p className="text-gray-500">No tienes productos en tu carrito</p>
              </div>
            )}
          </div>

          <div className="w-full lg:w-80">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:sticky lg:top-24">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Resumen</h3>

              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-gray-600">Total</span>

                <span className="text-lg font-bold text-gray-900">{`$${totalCart}`}</span>
              </div>

              <button onClick={handleCheckout} disabled={!cart.length} className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
                COMPRAR
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartView;
