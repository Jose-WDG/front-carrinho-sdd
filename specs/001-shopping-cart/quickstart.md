# Quickstart: Carrinho de Compras

## Prerequisites

- Node.js compativel com Angular 21: `^20.19.0`, `^22.12.0` ou `^24.0.0`
- Gerenciador de pacotes disponivel no ambiente

## Bootstrap

1. Criar uma aplicacao Angular `21.2.15` com routing, CSS e configuracao standalone.
2. Habilitar TypeScript estrito.
3. Adicionar ESLint, Prettier e Jest como ferramentas de desenvolvimento.
4. Criar a feature em `src/app/features/shopping-cart/`.
5. Registrar `/cart` como rota lazy e redirecionar `/` para `/cart`.

## Validation Commands

Os scripts do projeto devem expor comandos equivalentes a:

```text
lint
format:check
test
test:coverage
build
```

## Manual Validation

1. Abrir `/cart`.
2. Confirmar loading, sucesso, vazio e erro do catalogo.
3. Adicionar um produto disponivel.
4. Adicionar novamente o mesmo produto e confirmar consolidacao.
5. Aumentar e diminuir quantidade.
6. Confirmar remocao ao reduzir quantidade de 1 para 0.
7. Tentar exceder o estoque e confirmar feedback sem mutacao.
8. Remover um item e limpar o carrinho.
9. Validar teclado, foco visivel e mensagens acessiveis.
10. Repetir o fluxo em tela pequena e com ate 100 itens distintos.
11. Usar as ferramentas do navegador para limitar a CPU em 4 vezes e confirmar que
    cada alteracao local do carrinho atualiza os valores exibidos em ate 1 segundo.
12. Executar o build de producao e confirmar que o bundle inicial respeita o
    orcamento maximo de 500 kB.
13. Na aba de rede do navegador, abrir `/cart` e confirmar que seus recursos
    transferidos respeitam o orcamento total de ate 500 kB, desconsiderando os dados
    variaveis do catalogo.
