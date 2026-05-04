import { ILoginProps, IRegisterProps } from '@/types/types';
import Swal from 'sweetalert2';

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function register(userData: IRegisterProps) {
  try {
    const response = await fetch(`${APIURL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (response.ok) {
      Swal.fire({
        title: 'Éxito',
        text: 'Usuario registrado correctamente',
        icon: 'success',
        confirmButtonText: 'Aceptar',
      });
    } else {
      throw new Error('Falló el registro');
    }
  } catch (error: any) {
    Swal.fire({
      title: 'Error',
      text: 'Fallo al registrarse',
      icon: 'error',
      confirmButtonText: 'Aceptar',
    });
    throw new Error(error);
  }
}

export async function login(userData: ILoginProps) {
  try {
    const response = await fetch(`${APIURL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (response.ok) {
      const parsedResponse = await response.json();
      Swal.fire({
        title: 'Éxito',
        text: 'Usuario logueado correctamente',
        icon: 'success',
        confirmButtonText: 'Aceptar',
      });
      return parsedResponse;
    } else {
      throw new Error('Falló el servidor al loguearse');
    }
  } catch (error: any) {
    Swal.fire({
      title: 'Error',
      text: 'Fallo al loguearse',
      icon: 'error',
      confirmButtonText: 'Aceptar',
    });
    throw new Error(error);
  }
}
