'use client';

import { useAuth } from '@/context/AuthContext';

const DashboardView = () => {
  const { userData } = useAuth();
  const nameInitial = userData?.user.name?.charAt(0).toUpperCase();

  return (
    <section className="w-full min-h-full flex justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-4xl font-semibold mb-4 shadow-md">{nameInitial}</div>

            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 text-center">{userData?.user.name}</h1>

            <p className="text-gray-500 text-center">Perfil de usuario</p>
          </div>

          <div className="mx-auto max-w-xl space-y-5 flex flex-col items-center">
            <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-md">
              <span className="text-gray-500 text-sm text-right pr-4">Correo</span>
              <span className="text-gray-900 font-medium break-all">{userData?.user.email}</span>
            </div>

            <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-md">
              <span className="text-gray-500 text-sm text-right pr-4">Teléfono</span>
              <span className="text-gray-900 font-medium">{userData?.user.phone}</span>
            </div>

            <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-md">
              <span className="text-gray-500 text-sm text-right pr-4">Dirección</span>
              <span className="text-gray-900 font-medium">{userData?.user.address}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardView;
