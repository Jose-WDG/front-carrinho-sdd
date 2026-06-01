# Front Carrinho SDD

Aplicação frontend de carrinho de compras para e-commerce, desenvolvida com Angular
e orientada por especificações. O projeto permite selecionar produtos, acompanhar
valores e ajustar o carrinho antes da finalização do pedido.

## Funcionalidades

- Listagem de produtos disponíveis.
- Inclusão de produtos no carrinho.
- Consolidação de produtos repetidos em um único item.
- Aumento e redução de quantidades.
- Remoção individual de itens.
- Limpeza completa do carrinho.
- Cálculo automático de subtotais, quantidade total e valor total.
- Feedback visual para ações aceitas e restrições de estoque.
- Tratamento explícito de estados de carregamento, vazio e erro.
- Layout responsivo e controles acessíveis.

## Tecnologias

- Angular com Standalone Components.
- TypeScript com tipagem estrita.
- RxJS para estado reativo local.
- Angular Router com carregamento lazy da rota `/cart`.
- Angular HttpClient para acesso ao catálogo.
- Jest para testes automatizados.
- ESLint e Prettier para qualidade e padronização.

## Arquitetura

O projeto separa responsabilidades entre apresentação, estado e acesso a dados:

```text
src/app/
|-- core/
|-- features/
|   `-- shopping-cart/
|       |-- components/
|       |-- data-access/
|       |-- models/
|       |-- pages/
|       |-- state/
|       `-- testing/
|-- app.config.ts
`-- app.routes.ts
```

O estado do carrinho fica centralizado em `CartStoreService`. Os componentes
apresentacionais recebem dados e emitem eventos, enquanto a página container
coordena o catálogo e os comandos do usuário. O acesso HTTP permanece isolado em
`ProductCatalogService`.

## Desenvolvimento Guiado por Especificação

Este projeto utiliza **Spec-Driven Development (SDD)** com **Spec Kit**. A
implementação parte de artefatos revisados antes da escrita do código:

1. **Constituição**: define princípios obrigatórios de qualidade, arquitetura,
   testes, experiência do usuário e performance.
2. **Especificação**: registra contexto de negócio, requisitos funcionais, regras,
   critérios de aceite e cenários de teste.
3. **Plano técnico**: descreve decisões arquiteturais, responsabilidades e
   trade-offs.
4. **Tarefas**: transforma o plano em atividades sequenciais e rastreáveis.
5. **Implementação**: executa as tarefas com testes antes do código de produção.
6. **Validação**: confirma cobertura, lint, formatação, build, acessibilidade e
   performance.

Os documentos da funcionalidade ficam em:

```text
specs/001-shopping-cart/
|-- spec.md
|-- plan.md
|-- tasks.md
|-- research.md
|-- data-model.md
|-- quickstart.md
`-- contracts/
```

## Qualidade

A funcionalidade foi validada com:

- 31 testes automatizados.
- Cobertura superior a 80%.
- Verificação de lint e formatação.
- Build de produção com orçamento máximo de 500 kB para o bundle inicial.
- Validação responsiva em telas pequenas.
- Teste de atualização do carrinho com 100 itens e CPU limitada em 4 vezes.

## Como Executar

Após integrar a branch da funcionalidade:

```powershell
npm.cmd install
npm.cmd run start -- --port 5000
```

Acesse:

```text
http://localhost:5000/cart
```

Caso o PowerShell bloqueie `npm.ps1`, utilize explicitamente `npm.cmd`, como nos
comandos acima.

## Scripts Disponíveis

```powershell
npm.cmd run test
npm.cmd run test:coverage
npm.cmd run lint
npm.cmd run format:check
npm.cmd run build
```

## Branches

- `master`: branch principal do repositório.
- `001-shopping-cart`: implementação da funcionalidade de carrinho.
- `doc`: documentação do projeto.
