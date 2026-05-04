import Swal from 'sweetalert2';

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function createOrder(token: string, products: number[]) {
  try {
    const response = await fetch(`${APIURL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token,
      },
      body: JSON.stringify({ products }),
    });
    Swal.fire({
      title: 'Éxito',
      text: 'La compra se realizó correctamente',
      icon: 'success',
      confirmButtonText: 'Aceptar',
    });
    return response.json();
  } catch (error: any) {
    Swal.fire({
      title: 'Error',
      text: 'La compra no se pudo realizar',
      icon: 'error',
      confirmButtonText: 'Aceptar',
    });
    throw new Error(error);
  }
}

export async function getOrders(token: string) {
  try {
    const response = await fetch(`${APIURL}/users/orders`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token,
      },
    });
    return response.json();
  } catch (error: any) {
    Swal.fire({
      title: 'Error',
      text: 'Error al obtener las compras',
      icon: 'error',
      confirmButtonText: 'Aceptar',
    });
    throw new Error(error);
  }
}
