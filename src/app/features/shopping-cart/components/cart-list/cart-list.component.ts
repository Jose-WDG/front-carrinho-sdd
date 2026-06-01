import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cart-item.model';
import { CartItemComponent } from '../cart-item/cart-item.component';

@Component({
  selector: 'app-cart-list',
  imports: [CartItemComponent],
  templateUrl: './cart-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartListComponent {
  @Input() items: ReadonlyArray<CartItem> = [];
  @Output() readonly increaseRequested = new EventEmitter<string>();
  @Output() readonly decreaseRequested = new EventEmitter<string>();
  @Output() readonly removeRequested = new EventEmitter<string>();
}
