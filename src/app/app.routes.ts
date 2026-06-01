import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cart' },
  {
    path: 'cart',
    loadChildren: () =>
      import('./features/shopping-cart/shopping-cart.routes').then(
        (routes) => routes.SHOPPING_CART_ROUTES,
      ),
  },
  { path: '**', redirectTo: 'cart' },
];
