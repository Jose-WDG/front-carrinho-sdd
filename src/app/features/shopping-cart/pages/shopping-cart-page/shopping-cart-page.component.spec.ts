import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductCatalogService } from '../../data-access/product-catalog.service';
import { PRODUCTS } from '../../testing/shopping-cart.fixtures';
import { ShoppingCartPageComponent } from './shopping-cart-page.component';

describe('ShoppingCartPageComponent', () => {
  let fixture: ComponentFixture<ShoppingCartPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingCartPageComponent],
      providers: [
        {
          provide: ProductCatalogService,
          useValue: { loadProducts: () => of(PRODUCTS) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ShoppingCartPageComponent);
    fixture.detectChanges();
  });

  it('adiciona e consolida produtos disponíveis mantendo totais consistentes', () => {
    const addButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      'app-product-card button:not([disabled])',
    );

    addButton.click();
    addButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-cart-item')).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('Total de itens: 2');
    expect(fixture.nativeElement.textContent).toContain('R$');
  });

  it('aumenta, diminui e remove item pelos controles visíveis', () => {
    const addButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      'app-product-card button:not([disabled])',
    );
    addButton.click();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('[data-action="increase"]').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Total de itens: 2');

    fixture.nativeElement.querySelector('[data-action="decrease"]').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Total de itens: 1');

    fixture.nativeElement.querySelector('[data-action="remove"]').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Seu carrinho está vazio');
  });

  it('limpa um carrinho preenchido', () => {
    const addButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      'app-product-card button:not([disabled])',
    );
    addButton.click();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('app-cart-summary button').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Seu carrinho está vazio');
  });

  it('mantém controles identificáveis por nomes acessíveis', () => {
    const addButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      'app-product-card button:not([disabled])',
    );
    addButton.click();
    fixture.detectChanges();

    const labels = Array.from(
      fixture.nativeElement.querySelectorAll('button[aria-label]') as NodeListOf<HTMLButtonElement>,
    ).map((button) => button.getAttribute('aria-label'));

    expect(labels).toContain('Aumentar quantidade de Notebook');
    expect(labels).toContain('Diminuir quantidade de Notebook');
    expect(labels).toContain('Remover Notebook do carrinho');
  });

  it('ignora solicitação de produto inexistente', () => {
    fixture.componentInstance.addProduct('missing');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Seu carrinho está vazio');
  });
});
