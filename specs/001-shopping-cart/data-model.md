# Data Model: Carrinho de Compras

## Product

Representa um produto disponivel no catalogo.

| Field | Type | Rules |
|-------|------|-------|
| `id` | `string` | Obrigatorio, unico e imutavel |
| `name` | `string` | Obrigatorio e nao vazio |
| `unitPrice` | `number` | Obrigatorio e maior ou igual a zero |
| `availableStock` | `number` | Inteiro maior ou igual a zero |

## CartItem

Representa um produto consolidado no carrinho.

| Field | Type | Rules |
|-------|------|-------|
| `product` | `Product` | Obrigatorio |
| `quantity` | `number` | Inteiro entre 1 e `product.availableStock` |
| `subtotal` | `number` | Derivado: `product.unitPrice * quantity` |

## Cart

Representa o agregado local da selecao de compra.

| Field | Type | Rules |
|-------|------|-------|
| `items` | `ReadonlyArray<CartItem>` | Um item no maximo por `product.id` |
| `totalItems` | `number` | Derivado: soma das quantidades |
| `totalPrice` | `number` | Derivado: soma dos subtotais |

## CartFeedback

Representa o resultado observavel de uma tentativa de alteracao.

| Field | Type | Rules |
|-------|------|-------|
| `kind` | `'success' \| 'error' \| 'restriction'` | Obrigatorio |
| `message` | `string` | Claro, amigavel e acionavel |
| `productId` | `string \| undefined` | Presente quando o feedback se refere a produto |

## Relationships

- Um `Cart` possui zero ou mais `CartItem`.
- Cada `CartItem` referencia exatamente um `Product`.
- Cada `Product` aparece no maximo uma vez em `Cart.items`.

## State Transitions

| Current State | Action | Valid Result | Rejected Result |
|---------------|--------|--------------|-----------------|
| Produto ausente | Add available product | Criar item com quantidade 1 | Sem estoque: preservar carrinho e emitir restricao |
| Produto presente | Add product | Incrementar quantidade | Limite de estoque: preservar carrinho e emitir restricao |
| Item com quantidade maior que 1 | Decrease | Decrementar quantidade | N/A |
| Item com quantidade 1 | Decrease | Remover item | N/A |
| Item presente | Set invalid quantity | N/A | Preservar carrinho e emitir erro |
| Item presente | Remove | Remover item | N/A |
| Carrinho preenchido | Clear | Remover todos os itens | N/A |

## Invariants

- `quantity` nunca e negativa.
- Nenhuma quantidade excede o estoque disponivel.
- `subtotal`, `totalItems` e `totalPrice` sao sempre derivados dos itens atuais.
- Uma acao rejeitada nunca altera o carrinho.
