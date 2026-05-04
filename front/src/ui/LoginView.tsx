'use client';

import { useAuth } from '@/context/AuthContext';
import { validateFormLogin } from '@/lib/validate';
import { login } from '@/services/authService';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const LoginView = () => {
  const { setUserData } = useAuth();
  const router = useRouter();

  return (
    <section className="w-full min-h-full flex items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">Inicia Sesión</h1>

        <p className="text-center text-sm text-gray-500 mb-6">Accede a tu cuenta para continuar</p>

        <Formik
          initialValues={{ email: '', password: '' }}
          validate={validateFormLogin}
          onSubmit={async (values) => {
            const response = await login(values);
            const { token, user } = response;
            setUserData({ token, user });
            router.push('/');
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

              <button type="submit" disabled={!!errors.email || !!errors.password} className="mt-2 w-full py-3 rounded-xl text-sm font-semibold transition bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed">
                Iniciar Sesión
              </button>

              <p className="mt-4 text-center text-sm text-gray-600">
                ¿No tienes una cuenta?{' '}
                <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-700">
                  Regístrate aquí
                </Link>
              </p>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default LoginView;
