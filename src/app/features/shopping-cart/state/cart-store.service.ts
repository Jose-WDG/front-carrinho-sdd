import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserFeedback } from '../../../core/errors/user-feedback.model';
import { Cart } from '../models/cart.model';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

const EMPTY_CART: Cart = { items: [], totalItems: 0, totalPrice: 0 };

@Injectable({ providedIn: 'root' })
export class CartStoreService {
  private readonly cartSubject = new BehaviorSubject<Cart>(EMPTY_CART);
  private readonly feedbackSubject = new BehaviorSubject<UserFeedback | null>(null);

  readonly cart$: Observable<Cart> = this.cartSubject.asObservable();
  readonly feedback$: Observable<UserFeedback | null> = this.feedbackSubject.asObservable();

  addProduct(product: Product): void {
    if (product.availableStock === 0) {
      this.restrict(product.id, `${product.name} está indisponível no momento.`);
      return;
    }

    const current = this.cartSubject.value.items.find((item) => item.product.id === product.id);
    if (current) {
      this.setQuantity(product.id, current.quantity + 1);
      return;
    }

    this.updateItems([...this.cartSubject.value.items, this.createItem(product, 1)]);
    this.succeed(product.id, `${product.name} foi adicionado ao carrinho.`);
  }

  increaseQuantity(productId: string): void {
    const item = this.findItem(productId);
    if (item) {
      this.setQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: string): void {
    const item = this.findItem(productId);
    if (!item) {
      return;
    }

    this.setQuantity(productId, item.quantity - 1);
  }

  setQuantity(productId: string, quantity: number): void {
    const item = this.findItem(productId);
    if (!item) {
      return;
    }

    if (quantity < 0) {
      this.feedbackSubject.next({
        kind: 'error',
        message: 'A quantidade solicitada não é permitida.',
        productId,
      });
      return;
    }

    if (quantity === 0) {
      this.removeProduct(productId);
      return;
    }

    if (quantity > item.product.availableStock) {
      this.restrict(productId, `O limite de estoque de ${item.product.name} foi atingido.`);
      return;
    }

    this.updateItems(
      this.cartSubject.value.items.map((current) =>
        current.product.id === productId ? this.createItem(current.product, quantity) : current,
      ),
    );
    this.succeed(productId, `Quantidade de ${item.product.name} atualizada.`);
  }

  removeProduct(productId: string): void {
    const item = this.findItem(productId);
    if (!item) {
      return;
    }

    this.updateItems(
      this.cartSubject.value.items.filter((current) => current.product.id !== productId),
    );
    this.succeed(productId, `${item.product.name} foi removido do carrinho.`);
  }

  clear(): void {
    if (this.cartSubject.value.items.length === 0) {
      return;
    }

    this.updateItems([]);
    this.feedbackSubject.next({ kind: 'success', message: 'Carrinho limpo com sucesso.' });
  }

  private findItem(productId: string): CartItem | undefined {
    return this.cartSubject.value.items.find((item) => item.product.id === productId);
  }

  private createItem(product: Product, quantity: number): CartItem {
    return { product, quantity, subtotal: product.unitPrice * quantity };
  }

  private updateItems(items: ReadonlyArray<CartItem>): void {
    this.cartSubject.next({
      items,
      totalItems: items.reduce((total, item) => total + item.quantity, 0),
      totalPrice: items.reduce((total, item) => total + item.subtotal, 0),
    });
  }

  private succeed(productId: string, message: string): void {
    this.feedbackSubject.next({ kind: 'success', message, productId });
  }

  private restrict(productId: string, message: string): void {
    this.feedbackSubject.next({ kind: 'restriction', message, productId });
  }
}
