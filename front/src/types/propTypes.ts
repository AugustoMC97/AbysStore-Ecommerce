export interface ICardProps {
  name: string;
  image: string;
  price: number;
}

export interface IProductDetailPageProps {
  params: Promise<{ productID: string }>;
}
