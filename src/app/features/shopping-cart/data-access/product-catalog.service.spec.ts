import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductCatalogService } from './product-catalog.service';
import { PRODUCTS } from '../testing/shopping-cart.fixtures';

describe('ProductCatalogService', () => {
  let service: ProductCatalogService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ProductCatalogService],
    });
    service = TestBed.inject(ProductCatalogService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('carrega produtos tipados do catálogo', () => {
    const observer = jest.fn();

    service.loadProducts().subscribe(observer);
    http.expectOne('/products.json').flush(PRODUCTS);

    expect(observer).toHaveBeenCalledWith(PRODUCTS);
  });

  it('retorna lista vazia sem tratar como erro', () => {
    const observer = jest.fn();

    service.loadProducts().subscribe(observer);
    http.expectOne('/products.json').flush([]);

    expect(observer).toHaveBeenCalledWith([]);
  });

  it('mapeia falha externa para uma mensagem amigável', () => {
    const observer = { error: jest.fn() };

    service.loadProducts().subscribe(observer);
    http.expectOne('/products.json').flush('erro', { status: 500, statusText: 'Falha' });

    expect(observer.error).toHaveBeenCalledWith(
      new Error('Não foi possível carregar os produtos. Tente novamente.'),
    );
  });
});
