'use client';

import { validateFormRegister } from '@/lib/validate';
import { register } from '@/services/authService';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const RegisterView = () => {
  const router = useRouter();

  return (
    <section className="w-full min-h-full flex items-center justify-center px-4 py-8 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">Crea tu cuenta</h1>

        <p className="text-center text-sm text-gray-500 mb-6">Regístrate para comenzar a comprar</p>

        <Formik
          initialValues={{
            email: '',
            password: '',
            name: '',
            address: '',
            phone: '',
          }}
          validate={validateFormRegister}
          onSubmit={async (values) => {
            await register(values);
            router.push('/login');
          }}
        >
          {({ errors }) => (
            <Form className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Email</label>

                <Field type="email" name="email" className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />

                <ErrorMessage name="email" component="div" className="text-xs text-red-500" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Contraseña</label>

                <Field type="password" name="password" className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />

                <ErrorMessage name="password" component="div" className="text-xs text-red-500" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Nombre</label>

                <Field type="text" name="name" className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />

                <ErrorMessage name="name" component="div" className="text-xs text-red-500" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Dirección</label>

                <Field type="text" name="address" className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />

                <ErrorMessage name="address" component="div" className="text-xs text-red-500" />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Teléfono</label>

                <Field type="tel" name="phone" className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />

                <ErrorMessage name="phone" component="div" className="text-xs text-red-500" />
              </div>

              <button type="submit" disabled={!!errors.email || !!errors.password || !!errors.name || !!errors.address || !!errors.phone} className="mt-2 w-full py-3 rounded-xl text-sm font-semibold transition bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed">
                Registrarse
              </button>

              <p className="mt-4 text-center text-sm text-gray-600">
                ¿Ya tienes una cuenta?{' '}
                <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">
                  Inicia sesión aquí
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default RegisterView;
