import { TestBed } from '@angular/core/testing';
import { CartEmptyStateComponent } from './cart-empty-state.component';

describe('CartEmptyStateComponent', () => {
  it('orienta o usuário quando o carrinho está vazio', async () => {
    await TestBed.configureTestingModule({
      imports: [CartEmptyStateComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(CartEmptyStateComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Seu carrinho está vazio');
  });
});
