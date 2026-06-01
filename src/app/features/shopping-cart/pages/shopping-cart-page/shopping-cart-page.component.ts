import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { catchError, map, Observable, of, startWith, tap } from 'rxjs';
import { ProductCatalogService } from '../../data-access/product-catalog.service';
import { Product } from '../../models/product.model';
import { CartStoreService } from '../../state/cart-store.service';
import { CartEmptyStateComponent } from '../../components/cart-empty-state/cart-empty-state.component';
import { CartFeedbackComponent } from '../../components/cart-feedback/cart-feedback.component';
import { CartListComponent } from '../../components/cart-list/cart-list.component';
import { CartSummaryComponent } from '../../components/cart-summary/cart-summary.component';
import { ProductListComponent } from '../../components/product-list/product-list.component';

interface CatalogState {
  readonly products: ReadonlyArray<Product>;
  readonly loading: boolean;
  readonly error?: string;
}

@Component({
  selector: 'app-shopping-cart-page',
  imports: [
    AsyncPipe,
    CartEmptyStateComponent,
    CartFeedbackComponent,
    CartListComponent,
    CartSummaryComponent,
    ProductListComponent,
  ],
  templateUrl: './shopping-cart-page.component.html',
  styleUrl: './shopping-cart-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShoppingCartPageComponent {
  private readonly catalog = inject(ProductCatalogService);
  readonly store = inject(CartStoreService);
  private products = new Map<string, Product>();

  readonly catalogState$: Observable<CatalogState> = this.catalog.loadProducts().pipe(
    tap((products) => {
      this.products = new Map(products.map((product) => [product.id, product]));
    }),
    map((products) => ({ products, loading: false })),
    startWith({ products: [], loading: true }),
    catchError((error: Error) => of({ products: [], loading: false, error: error.message })),
  );

  addProduct(productId: string): void {
    const product = this.products.get(productId);
    if (product) {
      this.store.addProduct(product);
    }
  }
}
