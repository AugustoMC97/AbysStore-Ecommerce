'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const baseStyles = 'px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ease-out';

  const activeStyles = 'bg-blue-600 text-white shadow';
  const inactiveStyles = 'bg-gray-100 text-gray-600 hover:bg-gray-200';

  return (
    <section className="w-full min-h-full flex justify-center px-4 py-10 bg-gray-50">
      <div className="w-full max-w-xl">
        <div className="sticky top-6 z-20 flex justify-center mb-8">
          <div className="flex gap-2 bg-white p-2 rounded-xl shadow-sm border border-gray-100">
            <Link href="/dashboard" className={`${baseStyles} ${pathname === '/dashboard' ? activeStyles : inactiveStyles}`}>
              Perfil
            </Link>

            <Link href="/dashboard/orders" className={`${baseStyles} ${pathname === '/dashboard/orders' ? activeStyles : inactiveStyles}`}>
              Compras
            </Link>
          </div>
        </div>

        <div className="w-full">{children}</div>
      </div>
    </section>
  );
}
