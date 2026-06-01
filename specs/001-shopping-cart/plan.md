# Implementation Plan: Carrinho de Compras

**Branch**: `001-shopping-cart` | **Date**: 2026-06-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-shopping-cart/spec.md`

## Summary

Implementar uma aplicacao frontend Angular para listar produtos e administrar um
carrinho de compras antes do checkout. A solucao usa Angular 21.2.15, Standalone
Components, TypeScript estrito, RxJS e estado local encapsulado em um service da
feature. Componentes de pagina orquestram dados; componentes apresentacionais
recebem dados e emitem eventos. O acesso ao catalogo fica isolado em data access.

## Technical Context

**Language/Version**: TypeScript `>=5.9 <6.0`, Angular `21.2.15`, HTML e CSS

**Primary Dependencies**: Angular Router, Angular HttpClient, RxJS `^7.4.0`,
Reactive Forms somente quando houver entrada estruturada; ESLint e Prettier como
ferramentas de desenvolvimento

**Storage**: Estado do carrinho mantido em memoria durante a sessao atual; sem
persistencia entre sessoes

**Testing**: Jest para testes unitarios e de integracao de componentes; cobertura
minima de 80%; mocks ou stubs para chamadas externas

**Target Platform**: Navegadores web suportados pelo Baseline do Angular 21,
incluindo telas pequenas e grandes

**Project Type**: Aplicacao web frontend de projeto unico

**Performance Goals**: Refletir alteracoes do carrinho visualmente em ate 1 segundo;
manter interacoes responsivas com ate 100 itens distintos; limitar a transferencia
dos recursos necessarios para abrir `/cart` a 500 kB, desconsiderando dados variaveis
do catalogo; repetir a validacao local com limitacao de CPU em 4 vezes

**Constraints**: Sem bibliotecas externas de estado global; sem chamadas HTTP em
componentes; sem regras de negocio em templates; dependencias de terceiros minimas;
lint, formatacao e cobertura minima de 80% obrigatorios; build de producao MUST
falhar quando seu bundle inicial exceder 500 kB; a transferencia total dos recursos
necessarios para abrir `/cart` MUST ser validada separadamente no navegador porque a
rota e carregada sob demanda

**Scale/Scope**: Uma feature de catalogo e carrinho anterior ao checkout; ate 100
itens distintos no carrinho; sem autenticacao, pagamento, entrega, descontos ou
persistencia entre sessoes

## Constitution Check

*GATE: Passed before Phase 0 research. Re-checked after Phase 1 design.*

- **Approved specification**: PASS. A especificacao registra contexto de negocio,
  requisitos funcionais, criterios de aceite, casos de borda e cenarios de teste.
- **Angular architecture**: PASS. Standalone Components, DI, container components,
  presentational components e data access isolado estao definidos.
- **Quality**: PASS. TypeScript estrito, feature folders, ESLint e Prettier estao
  previstos.
- **Testing**: PASS. Testes unitarios, integracao de componentes, mocks ou stubs e
  cobertura minima de 80% estao definidos.
- **UX and accessibility**: PASS. Loading, vazio, erro, sucesso, feedback de
  restricao, responsividade e acessibilidade estao incluidos no design.
- **Performance**: PASS. Metas mensuraveis, lazy loading da rota, tracking de listas,
  orcamento de transferencia de 500 kB e validacao com ate 100 itens sob limitacao
  de CPU em 4 vezes estao documentados.
- **Simplicity**: PASS. O estado local em service reativo atende o escopo sem
  biblioteca de gerenciamento global.

## Architectural Decisions

### 1. Organizacao por feature

**Decision**: Organizar o codigo em `core`, `shared` e `features/shopping-cart`,
mantendo catalogo, carrinho, estado e data access proximos da funcionalidade.

**Advantages**: Facilita navegacao, ownership e evolucao incremental. Evita pastas
globais excessivas por tipo tecnico.

**Disadvantages**: Alguns componentes pequenos permanecem especificos da feature.

**Trade-off**: Reutilizacao futura sera promovida para `shared` somente quando
existir uso concreto em mais de uma feature.

### 2. Estado local com service reativo

**Decision**: Encapsular o estado do carrinho em `CartStoreService`, disponibilizar
estado derivado como streams somente leitura e centralizar comandos de adicionar,
alterar, remover e limpar.

**Advantages**: Mantem regras testaveis, estado consistente e componentes simples.
RxJS atende fluxos assincronos sem dependencia adicional.

**Disadvantages**: O service exige disciplina para nao expor mutacao direta.

**Trade-off**: Nao usar NgRx, Akita ou NGXS. O escopo possui um agregado local e nao
justifica estado global, reducers ou efeitos adicionais.

### 3. Containers e componentes apresentacionais

**Decision**: Usar pages como containers e componentes de catalogo, item, resumo,
estado vazio e feedback como apresentacionais.

**Advantages**: Separa orquestracao de renderizacao, melhora testes e favorece
reutilizacao.

**Disadvantages**: Cria mais arquivos que um componente unico.

**Trade-off**: A separacao sera aplicada somente a responsabilidades observaveis;
componentes triviais nao serao fragmentados sem beneficio.

### 4. Acesso a dados isolado

**Decision**: Concentrar comunicacao HTTP em `ProductCatalogService`, retornando
contratos tipados para os containers.

**Advantages**: Componentes nao conhecem transporte, erros externos ficam
centralizados e testes usam mocks simples.

**Disadvantages**: Adiciona uma camada entre pagina e HttpClient.

**Trade-off**: Nao criar repository generico; um service especifico de catalogo e
suficiente para o escopo atual.

### 5. Roteamento lazy e pagina unica da feature

**Decision**: Carregar a rota `/cart` sob demanda e apresentar catalogo e carrinho
na mesma pagina responsiva.

**Advantages**: Reduz carga inicial e mantem o fluxo principal previsivel.

**Disadvantages**: A pagina precisa adaptar layout para telas estreitas.

**Trade-off**: Nao separar catalogo e carrinho em rotas distintas porque isso
aumentaria navegacao sem agregar valor ao escopo aprovado.

### 6. Jest para testes automatizados

**Decision**: Usar Jest para testes unitarios e de integracao de componentes.

**Advantages**: Execucao simples, boa experiencia local e menor dependencia de
navegador durante testes automatizados.

**Disadvantages**: Requer configuracao explicita no bootstrap Angular.

**Trade-off**: Jasmine e Karma continuam alternativas validas, mas Jest reduz
atrito operacional para este projeto novo.

## Project Structure

### Documentation (this feature)

```text
specs/001-shopping-cart/
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
|-- contracts/
|   `-- ui-contracts.md
|-- checklists/
|   `-- requirements.md
`-- tasks.md
```

### Source Code (repository root)

```text
src/
|-- app/
|   |-- app.config.ts
|   |-- app.routes.ts
|   |-- core/
|   |   `-- errors/
|   |       `-- user-feedback.model.ts
|   |-- shared/
|   |   `-- ui/
|   |-- features/
|   |   `-- shopping-cart/
|   |       |-- shopping-cart.routes.ts
|   |       |-- models/
|   |       |   |-- product.model.ts
|   |       |   |-- cart-item.model.ts
|   |       |   `-- cart.model.ts
|   |       |-- data-access/
|   |       |   `-- product-catalog.service.ts
|   |       |-- state/
|   |       |   `-- cart-store.service.ts
|   |       |-- pages/
|   |       |   `-- shopping-cart-page/
|   |       |-- components/
|   |       |   |-- product-list/
|   |       |   |-- product-card/
|   |       |   |-- cart-list/
|   |       |   |-- cart-item/
|   |       |   |-- cart-summary/
|   |       |   |-- cart-empty-state/
|   |       |   `-- cart-feedback/
|   |       `-- testing/
|   |           `-- shopping-cart.fixtures.ts
|   `-- app.component.ts
|-- styles.css
`-- main.ts
```

**Structure Decision**: Projeto Angular unico organizado por feature. `core`
contem preocupacoes transversais realmente compartilhadas; `shared` recebe apenas
UI reutilizada por mais de uma feature; `features/shopping-cart` concentra tudo que
pertence ao carrinho.

## Component Responsibilities

| Component | Type | Responsibility |
|-----------|------|----------------|
| `ShoppingCartPageComponent` | Container | Carregar catalogo, assinar estado do carrinho, encaminhar comandos e coordenar feedback |
| `ProductListComponent` | Presentational | Exibir lista, loading, erro e vazio do catalogo |
| `ProductCardComponent` | Presentational | Exibir produto e emitir solicitacao de adicao |
| `CartListComponent` | Presentational | Exibir itens consolidados e usar tracking por identificador |
| `CartItemComponent` | Presentational | Exibir item, quantidade, subtotal e emitir aumento, reducao ou remocao |
| `CartSummaryComponent` | Presentational | Exibir quantidade total, valor total e emitir limpeza |
| `CartEmptyStateComponent` | Presentational | Exibir orientacao quando nao houver itens |
| `CartFeedbackComponent` | Presentational | Comunicar sucesso, erro e restricao de forma acessivel |

## Service Responsibilities

| Service | Responsibility |
|---------|----------------|
| `ProductCatalogService` | Buscar produtos com HttpClient, mapear falhas externas e expor contratos tipados |
| `CartStoreService` | Manter estado local, aplicar regras de estoque e quantidade, calcular subtotais e total, expor streams somente leitura |

## State Strategy

- O carrinho e um agregado local mantido em memoria no `CartStoreService`.
- Componentes consomem streams somente leitura por meio de RxJS.
- Alteracoes ocorrem apenas por comandos explicitos do service.
- Valores derivados sao recalculados a partir dos itens; nao existe mutacao
  independente de subtotal ou total.
- Falhas de regra retornam feedback tipado e preservam o estado anterior.
- Nao ha biblioteca de estado global nesta fase.

## Routing Strategy

| Path | Loading | Purpose |
|------|---------|---------|
| `/` | Redirect | Redirecionar para `/cart` |
| `/cart` | Lazy | Exibir catalogo e carrinho |
| `**` | Redirect | Redirecionar rotas desconhecidas para `/cart` |

## Error And Loading Strategy

- O catalogo possui estados explicitos: loading, success, empty e error.
- Restricoes do carrinho sao feedback de dominio, nao falhas silenciosas.
- Erros exibidos ao usuario sao claros, amigaveis e acionaveis.
- O estado valido anterior permanece intacto quando uma acao e rejeitada.
- Mensagens usam uma area acessivel para anunciar mudancas relevantes.

## Accessibility And Responsiveness

- Usar HTML semantico, nomes acessiveis para botoes e foco visivel.
- Nao depender exclusivamente de cor para estados ou mensagens.
- Anunciar feedback e alteracoes relevantes de quantidade e total.
- Preservar ordem de tabulacao previsivel.
- Usar layout adaptativo: duas colunas em telas amplas e uma coluna em telas
  estreitas, sem ocultar acoes essenciais.

## Performance Validation

- Medir o tempo entre cada comando local do carrinho e a exibicao dos valores
  derivados atualizados; o limite e de 1 segundo.
- Executar o mesmo fluxo com ate 100 itens distintos e limitacao de CPU em 4 vezes
  para representar dispositivos de baixa capacidade.
- Configurar o build de producao para falhar quando o bundle inicial exceder 500 kB.
- Medir no navegador a transferencia total dos recursos necessarios para abrir
  `/cart`; o limite tambem e de 500 kB, desconsiderando dados variaveis do catalogo.
- Registrar qualquer otimizacao adicional somente depois de uma medicao demonstrar
  necessidade.

## Testing Strategy

- Testes unitarios do `CartStoreService` cobrem consolidacao, limites de estoque,
  quantidade minima, remocao em zero, limpeza, subtotais e total.
- Testes unitarios do `ProductCatalogService` cobrem sucesso, vazio e erro com
  HttpClient simulado.
- Testes de componentes apresentacionais cobrem entradas, saidas e estados
  acessiveis.
- Testes de integracao do `ShoppingCartPageComponent` cobrem jornadas criticas.
- Cobertura automatizada minima de 80%.
- Testes seguem Arrange, Act e Assert e nao dependem de ordem de execucao.

## Complexity Tracking

Nenhuma violacao da constituicao foi identificada.
