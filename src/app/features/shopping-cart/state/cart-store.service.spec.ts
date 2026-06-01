import { firstValueFrom } from 'rxjs';
import { CartStoreService } from './cart-store.service';
import {
  AVAILABLE_PRODUCT,
  LIMITED_PRODUCT,
  OUT_OF_STOCK_PRODUCT,
  createManyProducts,
} from '../testing/shopping-cart.fixtures';

describe('CartStoreService', () => {
  let store: CartStoreService;

  beforeEach(() => {
    store = new CartStoreService();
  });

  it('adiciona produto disponível e deriva os totais', async () => {
    store.addProduct(AVAILABLE_PRODUCT);

    await expect(firstValueFrom(store.cart$)).resolves.toEqual({
      items: [{ product: AVAILABLE_PRODUCT, quantity: 1, subtotal: 3500 }],
      totalItems: 1,
      totalPrice: 3500,
    });
  });

  it('consolida adições repetidas em um único item', async () => {
    store.addProduct(AVAILABLE_PRODUCT);
    store.addProduct(AVAILABLE_PRODUCT);

    const cart = await firstValueFrom(store.cart$);

    expect(cart.items).toEqual([{ product: AVAILABLE_PRODUCT, quantity: 2, subtotal: 7000 }]);
  });

  it('preserva o carrinho ao tentar adicionar produto sem estoque', async () => {
    store.addProduct(OUT_OF_STOCK_PRODUCT);

    await expect(firstValueFrom(store.cart$)).resolves.toEqual({
      items: [],
      totalItems: 0,
      totalPrice: 0,
    });
    await expect(firstValueFrom(store.feedback$)).resolves.toMatchObject({
      kind: 'restriction',
      productId: OUT_OF_STOCK_PRODUCT.id,
    });
  });

  it('preserva o carrinho quando a quantidade ultrapassa o estoque', async () => {
    store.addProduct(LIMITED_PRODUCT);
    store.increaseQuantity(LIMITED_PRODUCT.id);

    expect((await firstValueFrom(store.cart$)).items[0]?.quantity).toBe(1);
  });

  it('aumenta e diminui quantidade atualizando os totais', async () => {
    store.addProduct(AVAILABLE_PRODUCT);
    store.increaseQuantity(AVAILABLE_PRODUCT.id);
    store.decreaseQuantity(AVAILABLE_PRODUCT.id);

    expect(await firstValueFrom(store.cart$)).toMatchObject({ totalItems: 1, totalPrice: 3500 });
  });

  it('remove o item quando a quantidade é reduzida de um para zero', async () => {
    store.addProduct(AVAILABLE_PRODUCT);
    store.decreaseQuantity(AVAILABLE_PRODUCT.id);

    expect((await firstValueFrom(store.cart$)).items).toEqual([]);
  });

  it('rejeita quantidade negativa preservando o estado válido', async () => {
    store.addProduct(AVAILABLE_PRODUCT);
    store.setQuantity(AVAILABLE_PRODUCT.id, -1);

    expect((await firstValueFrom(store.cart$)).items[0]?.quantity).toBe(1);
    await expect(firstValueFrom(store.feedback$)).resolves.toMatchObject({ kind: 'error' });
  });

  it('remove individualmente e limpa todos os itens', async () => {
    store.addProduct(AVAILABLE_PRODUCT);
    store.addProduct(LIMITED_PRODUCT);
    store.removeProduct(AVAILABLE_PRODUCT.id);

    expect((await firstValueFrom(store.cart$)).items).toHaveLength(1);

    store.clear();

    expect((await firstValueFrom(store.cart$)).items).toEqual([]);
  });

  it('mantém atualização local abaixo de um segundo com cem itens', async () => {
    const startedAt = performance.now();

    createManyProducts(100).forEach((product) => store.addProduct(product));

    expect((await firstValueFrom(store.cart$)).items).toHaveLength(100);
    expect(performance.now() - startedAt).toBeLessThan(1000);
  });

  it('ignora comandos para um item ausente e limpeza de carrinho vazio', async () => {
    store.increaseQuantity('missing');
    store.decreaseQuantity('missing');
    store.setQuantity('missing', 2);
    store.removeProduct('missing');
    store.clear();

    await expect(firstValueFrom(store.cart$)).resolves.toEqual({
      items: [],
      totalItems: 0,
      totalPrice: 0,
    });
  });
});
