import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-cart-empty-state',
  template: '<p>Seu carrinho está vazio. Adicione produtos para começar.</p>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartEmptyStateComponent {}
