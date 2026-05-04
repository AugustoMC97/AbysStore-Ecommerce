'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import SearchBar from './SearchBar';

const NavBar = () => {
  const { userData, handleLogout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(Array.isArray(cart) ? cart.length : 0);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('storage', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
    };
  }, []);

  const navButtonStyles = 'px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition';

  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center">
          <img src="/logo-abysstore.png" alt="AbysStore" className="h-14 w-auto" />
        </Link>

        <ul className="hidden lg:flex items-center gap-2">
          <li>
            <Link href="/" className={navButtonStyles}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/product" className={navButtonStyles}>
              Productos
            </Link>
          </li>
          <li>
            <Link href="/product/iphone" className={navButtonStyles}>
              iPhone
            </Link>
          </li>
          <li>
            <Link href="/product/ipad" className={navButtonStyles}>
              iPad
            </Link>
          </li>
          <li>
            <Link href="/product/mac" className={navButtonStyles}>
              Mac
            </Link>
          </li>
        </ul>

        <SearchBar />

        <div className="flex items-center gap-3">
          {!userData?.token ? (
            <div className="hidden md:flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition">
                Iniciar Sesión
              </Link>

              <Link href="/register" className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition">
                Registrarse
              </Link>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition">
                📊 Perfil
              </Link>

              <Link href="/cart" className="relative p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition">
                🛒
                {cartCount > 0 && <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-20px items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-semibold text-white">{cartCount}</span>}
              </Link>

              <div className="hidden lg:flex flex-col items-end">
                <span className="text-xs text-gray-500 font-medium">Bienvenido</span>
                <span className="text-sm font-bold text-gray-900 leading-tight">{userData.user.name.split(' ')[0]}</span>
              </div>

              <button onClick={handleLogout} className="rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition">
                Cerrar Sesión
              </button>
            </div>
          )}

          <button className="lg:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white py-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <Link href="/" className="text-gray-700 text-base font-medium">
              Home
            </Link>

            <Link href="/product" className="text-gray-700 text-base font-medium">
              Productos
            </Link>

            <Link href="/product/iphone" className="text-gray-700 text-base font-medium">
              iPhone
            </Link>

            <Link href="/product/ipad" className="text-gray-700 text-base font-medium">
              iPad
            </Link>

            <Link href="/product/mac" className="text-gray-700 text-base font-medium">
              Mac
            </Link>

            <div className="w-full max-w-xs border-t pt-4 flex flex-col items-center gap-3">
              {userData?.token && (
                <>
                  <Link href="/dashboard" className="font-medium">
                    Perfil
                  </Link>

                  <Link href="/cart" className="font-medium">
                    Carrito{cartCount > 0 ? ` (${cartCount})` : ''}
                  </Link>

                  <button onClick={handleLogout} className="w-full rounded-md border border-red-200 px-3 py-2 text-red-600 font-semibold">
                    Cerrar Sesión
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
