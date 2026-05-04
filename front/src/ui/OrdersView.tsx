'use client';

import { useAuth } from '@/context/AuthContext';
import { getOrders } from '@/services/ordersService';
import { IOrder, IProduct } from '@/types/types';
import { useEffect, useState } from 'react';

const OrdersView = () => {
  const { userData } = useAuth();
  const [orders, setOrders] = useState<IOrder[]>();

  const handleGetOrders = async () => {
    if (userData?.token) {
      const orders = await getOrders(userData.token);

      const sortedOrders = orders.sort((a: IOrder, b: IOrder) => new Date(b.date).getTime() - new Date(a.date).getTime());

      setOrders(sortedOrders);
    }
  };

  const calculateOrderTotal = (products: IProduct[]) => {
    return products.reduce((acc, product) => acc + product.price, 0);
  };

  useEffect(() => {
    handleGetOrders();
  }, [userData]);

  return (
    <section className="flex justify-center px-4 py-1">
      {orders?.length ? (
        <div className="space-y-4 w-full max-w-2xl">
          {orders.map((order, index) => {
            const orderNumber = (index + 1).toString().padStart(5, '0');

            return (
              <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="grid grid-cols-[auto_1fr_auto] items-center mb-3">
                  <h2 className="text-sm font-semibold text-gray-900">Orden #{orderNumber}</h2>

                  <span className={`text-xs font-medium px-3 py-1 rounded-full w-fit justify-self-start ${order.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{order.status === 'approved' ? 'Aprobada' : 'Rechazada'}</span>
                </div>

                <p className="text-sm text-gray-500 mb-4">Fecha: {new Date(order.date).toLocaleDateString()}</p>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Productos</p>

                  <ul className="space-y-2">
                    {order.products.map((product) => (
                      <li key={product.id} className="flex justify-between items-center text-sm text-gray-600">
                        <span>• {product.name}</span>
                        <span className="font-medium text-gray-900">${product.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-sm text-gray-500">Total pagado</span>

                  <span className="text-sm font-semibold text-gray-900">${calculateOrderTotal(order.products)}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
          <p className="text-gray-500">No tienes órdenes creadas aún</p>
        </div>
      )}
    </section>
  );
};

export default OrdersView;
