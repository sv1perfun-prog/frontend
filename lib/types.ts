export type Product = {
  id: number;
  name: string;
  price: number;
  image: string | null;
  description: string | null;
};

export type Order = {
  id: number;
  userId: number;
  productId: number;
  createdAt: string;
  updatedAt: string;
};

export type LoginResponse = {
  accessToken: string;
  tokenType: string;
  expiresAt: string;
};

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export type RegisterRequest = {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  birthDate: string;
};
