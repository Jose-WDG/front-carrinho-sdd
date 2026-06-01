import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartListComponent } from './cart-list.component';
import { AVAILABLE_PRODUCT } from '../../testing/shopping-cart.fixtures';

describe('CartListComponent', () => {
  let fixture: ComponentFixture<CartListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartListComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartListComponent);
  });

  it('renderiza itens consolidados', () => {
    fixture.componentRef.setInput('items', [
      { product: AVAILABLE_PRODUCT, quantity: 2, subtotal: 7000 },
    ]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-cart-item')).toHaveLength(1);
  });
});
