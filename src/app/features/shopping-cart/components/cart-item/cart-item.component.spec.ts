import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartItemComponent } from './cart-item.component';
import { AVAILABLE_PRODUCT } from '../../testing/shopping-cart.fixtures';

describe('CartItemComponent', () => {
  let fixture: ComponentFixture<CartItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartItemComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartItemComponent);
    fixture.componentRef.setInput('item', {
      product: AVAILABLE_PRODUCT,
      quantity: 2,
      subtotal: 7000,
    });
    fixture.detectChanges();
  });

  it('renderiza produto, quantidade e subtotal', () => {
    expect(fixture.nativeElement.textContent).toContain('Notebook');
    expect(fixture.nativeElement.textContent).toContain('2');
    expect(fixture.nativeElement.textContent).toContain('R$');
  });

  it('emite aumento, redução e remoção', () => {
    const increase = jest.fn();
    const decrease = jest.fn();
    const remove = jest.fn();
    fixture.componentInstance.increaseRequested.subscribe(increase);
    fixture.componentInstance.decreaseRequested.subscribe(decrease);
    fixture.componentInstance.removeRequested.subscribe(remove);

    fixture.nativeElement.querySelector('[data-action="increase"]').click();
    fixture.nativeElement.querySelector('[data-action="decrease"]').click();
    fixture.nativeElement.querySelector('[data-action="remove"]').click();

    expect(increase).toHaveBeenCalledWith(AVAILABLE_PRODUCT.id);
    expect(decrease).toHaveBeenCalledWith(AVAILABLE_PRODUCT.id);
    expect(remove).toHaveBeenCalledWith(AVAILABLE_PRODUCT.id);
  });
});
