import { Product } from '../models/product.model';

export const AVAILABLE_PRODUCT: Product = {
  id: 'notebook',
  name: 'Notebook',
  unitPrice: 3500,
  availableStock: 5,
};

export const LIMITED_PRODUCT: Product = {
  id: 'headphone',
  name: 'Fone de ouvido',
  unitPrice: 250,
  availableStock: 1,
};

export const OUT_OF_STOCK_PRODUCT: Product = {
  id: 'monitor',
  name: 'Monitor',
  unitPrice: 1200,
  availableStock: 0,
};

export const PRODUCTS: ReadonlyArray<Product> = [
  AVAILABLE_PRODUCT,
  LIMITED_PRODUCT,
  OUT_OF_STOCK_PRODUCT,
];

export const createManyProducts = (count: number): ReadonlyArray<Product> =>
  Array.from({ length: count }, (_, index) => ({
    id: `product-${index + 1}`,
    name: `Produto ${index + 1}`,
    unitPrice: index + 1,
    availableStock: 2,
  }));
