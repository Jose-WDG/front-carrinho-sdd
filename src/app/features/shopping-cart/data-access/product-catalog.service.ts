import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductCatalogService {
  private readonly http = inject(HttpClient);

  loadProducts(): Observable<ReadonlyArray<Product>> {
    return this.http
      .get<ReadonlyArray<Product>>('/products.json')
      .pipe(
        catchError(() =>
          throwError(() => new Error('Não foi possível carregar os produtos. Tente novamente.')),
        ),
      );
  }
}
