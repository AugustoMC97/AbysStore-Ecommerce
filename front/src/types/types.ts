export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
}

export interface ILoginProps {
  email: string;
  password: string;
}

export interface ILoginErrors {
  email?: string;
  password?: string;
}

export interface IRegisterProps {
  email: string;
  password: string;
  name: string;
  address: string;
  phone: string;
}

export interface IRegisterErrors {
  email?: string;
  password?: string;
  name?: string;
  address?: string;
  phone?: string;
}

export interface IUserSession {
  token: string;
  user: {
    id: number;
    name: string;
    address: string;
    phone: string;
    email: string;
    order: [];
  };
}

export interface IOrder {
  date: Date;
  id: number;
  status: string;
  products: IProduct[];
}
