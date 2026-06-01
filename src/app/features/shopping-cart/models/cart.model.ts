import { CartItem } from './cart-item.model';

export interface Cart {
  readonly items: ReadonlyArray<CartItem>;
  readonly totalItems: number;
  readonly totalPrice: number;
}
