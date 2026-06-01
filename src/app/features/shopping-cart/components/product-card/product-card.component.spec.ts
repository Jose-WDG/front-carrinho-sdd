import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCardComponent } from './product-card.component';
import { AVAILABLE_PRODUCT, OUT_OF_STOCK_PRODUCT } from '../../testing/shopping-cart.fixtures';

describe('ProductCardComponent', () => {
  let fixture: ComponentFixture<ProductCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductCardComponent] }).compileComponents();
    fixture = TestBed.createComponent(ProductCardComponent);
  });

  it('emite solicitação de adição pelo identificador', () => {
    fixture.componentRef.setInput('product', AVAILABLE_PRODUCT);
    const observer = jest.fn();
    fixture.componentInstance.addRequested.subscribe(observer);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();

    expect(observer).toHaveBeenCalledWith(AVAILABLE_PRODUCT.id);
  });

  it('desabilita adição e informa indisponibilidade sem estoque', () => {
    fixture.componentRef.setInput('product', OUT_OF_STOCK_PRODUCT);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Indisponível');
  });
});
