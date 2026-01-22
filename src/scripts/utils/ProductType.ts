export type ProductType = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: {
    image: string;
    name: string;
  };
  quantity: number;
};
