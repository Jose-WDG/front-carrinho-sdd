import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';
import { PRODUCTS } from '../../testing/shopping-cart.fixtures';

describe('ProductListComponent', () => {
  let fixture: ComponentFixture<ProductListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductListComponent] }).compileComponents();
    fixture = TestBed.createComponent(ProductListComponent);
  });

  it.each([
    ['loading', true, [], undefined, 'Carregando produtos'],
    ['vazio', false, [], undefined, 'Nenhum produto disponível'],
    ['erro', false, [], 'Falha externa', 'Falha externa'],
  ])('exibe estado %s do catálogo', (_name, loading, products, error, text) => {
    fixture.componentRef.setInput('loading', loading);
    fixture.componentRef.setInput('products', products);
    fixture.componentRef.setInput('error', error);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(text);
  });

  it('renderiza produtos carregados', () => {
    fixture.componentRef.setInput('products', PRODUCTS);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-product-card')).toHaveLength(3);
  });
});
