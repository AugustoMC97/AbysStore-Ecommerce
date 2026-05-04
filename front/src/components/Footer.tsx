import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-200 bg-white pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <img src="/logo-abysstore.png" alt="AbysStore" className="h-12 w-auto mb-4 opacity-80" />
            <p className="text-sm text-gray-500 leading-relaxed">La mejor tecnología de Apple y accesorios premium en un solo lugar. Calidad y confianza en cada compra.</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-4">Productos</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">iPhone</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">iPad</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">MacBook</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-4">Ayuda</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Preguntas frecuentes</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Envíos y devoluciones</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Contacto</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Términos y condiciones</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Política de privacidad</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Garantía</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} AbysStore. Todos los derechos reservados.</p>

          <div className="flex items-center gap-6">
            <Link href="#" className="text-gray-400 hover:text-blue-600 text-sm transition-colors">
              Instagram
            </Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600 text-sm transition-colors">
              Facebook
            </Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600 text-sm transition-colors">
              Twitter (X)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
