import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartSummaryComponent } from './cart-summary.component';

describe('CartSummaryComponent', () => {
  let fixture: ComponentFixture<CartSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CartSummaryComponent] }).compileComponents();
    fixture = TestBed.createComponent(CartSummaryComponent);
  });

  it('renderiza totais e permite limpar carrinho preenchido', () => {
    fixture.componentRef.setInput('totalItems', 2);
    fixture.componentRef.setInput('totalPrice', 7000);
    fixture.detectChanges();
    const observer = jest.fn();
    fixture.componentInstance.clearRequested.subscribe(observer);

    fixture.nativeElement.querySelector('button').click();

    expect(fixture.nativeElement.textContent).toContain('2');
    expect(observer).toHaveBeenCalled();
  });

  it('não oferece limpeza para carrinho vazio', () => {
    fixture.componentRef.setInput('totalItems', 0);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('button')).toBeNull();
  });
});
