# Tarefas: Carrinho de Compras

**Entrada**: Documentos de design em `/specs/001-shopping-cart/`

**Pré-requisitos**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contracts.md, quickstart.md

**Testes**: As tarefas de teste são obrigatórias. Escreva cada teste antes da
implementação correspondente e confirme que ele falha antes de implementar o
comportamento.

**Organização**: As tarefas são agrupadas por história de usuário para preservar
entrega e validação independentes.

## Formato: `[ID] [P?] [História] Descrição`

- **[P]**: Pode ser executada em paralelo porque altera arquivos diferentes sem
  dependência incompleta.
- **[História]**: Mapeia a tarefa para uma história de usuário de spec.md.
- Toda tarefa inclui um caminho de arquivo exato.

## Fase 1: Configuração (Infraestrutura Compartilhada)

**Objetivo**: Inicializar a aplicação Angular e as ferramentas de qualidade.

- [X] T001 Inicializar aplicação standalone Angular 21.2.15 com roteamento, CSS, TypeScript estrito e orçamento máximo de 500 kB para o bundle inicial de produção em package.json, angular.json, tsconfig.json, src/main.ts e src/app/app.config.ts
- [X] T002 [P] Configurar scripts e regras de ESLint e Prettier em ./package.json, ./eslint.config.js, ./.prettierrc e ./.prettierignore
- [X] T003 [P] Configurar scripts de teste e cobertura do Jest com limite mínimo de 80% em ./package.json, ./jest.config.ts e ./setup-jest.ts
- [X] T004 [P] Criar base global de estilos responsivos com regras de foco visível em src/styles.css

**Ponto de verificação**: Inicialização da aplicação e scripts de formatação, lint,
testes e cobertura estão disponíveis.

---

## Fase 2: Fundação (Pré-requisitos Bloqueadores)

**Objetivo**: Criar contratos compartilhados, roteamento, fixtures e limites da
funcionalidade exigidos por todas as histórias de usuário.

**CRÍTICO**: Nenhum trabalho de história de usuário começa antes da conclusão desta
fase.

- [X] T005 Criar contrato tipado de feedback ao usuário em src/app/core/errors/user-feedback.model.ts
- [X] T006 [P] Criar modelo de domínio Product em src/app/features/shopping-cart/models/product.model.ts
- [X] T007 [P] Criar modelos de domínio CartItem e Cart em src/app/features/shopping-cart/models/cart-item.model.ts e src/app/features/shopping-cart/models/cart.model.ts
- [X] T008 [P] Criar fixtures determinísticas de produtos disponíveis, com estoque limitado e sem estoque em src/app/features/shopping-cart/testing/shopping-cart.fixtures.ts
- [X] T009 Configurar redirecionamentos raiz e carregamento lazy de `/cart` em src/app/app.routes.ts e src/app/features/shopping-cart/shopping-cart.routes.ts
- [X] T010 [P] Escrever testes de sucesso HTTP, vazio e erro de ProductCatalogService com mocks em src/app/features/shopping-cart/data-access/product-catalog.service.spec.ts
- [X] T011 Implementar carregamento tipado do catálogo com HttpClient e mapeamento de erros externos em src/app/features/shopping-cart/data-access/product-catalog.service.ts
- [X] T012 Criar estrutura inicial do container standalone ShoppingCartPageComponent com orquestração do carregamento do catálogo em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.ts, src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.html e src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.css

**Ponto de verificação**: A rota da funcionalidade carrega um container inicial e o
acesso ao catálogo está isolado dos componentes.

---

## Fase 3: História de Usuário 1 - Adicionar produtos ao carrinho (Prioridade: P1) MVP

**Objetivo**: Exibir produtos e permitir a adição dos itens disponíveis, consolidando
duplicados e rejeitando violações de estoque.

**Teste independente**: Carregar produtos disponíveis, com estoque limitado e sem
estoque; adicionar duas vezes um produto disponível; confirmar um item no carrinho
com quantidade 2; então confirmar que tentativas sem estoque ou acima do estoque
preservam o estado e emitem feedback.

### Testes da História de Usuário 1

- [X] T013 [P] [US1] Escrever testes de adição, consolidação de duplicados e rejeição por falta ou limite de estoque de CartStoreService em src/app/features/shopping-cart/state/cart-store.service.spec.ts
- [X] T014 [P] [US1] Escrever testes de entrada, rótulo acessível, estoque desabilitado e saída de adição de ProductCardComponent em src/app/features/shopping-cart/components/product-card/product-card.component.spec.ts
- [X] T015 [P] [US1] Escrever testes de loading, sucesso, vazio, erro e encaminhamento de adição de ProductListComponent em src/app/features/shopping-cart/components/product-list/product-list.component.spec.ts
- [X] T016 [P] [US1] Escrever testes de anúncio acessível para mensagens de sucesso, erro e restrição de CartFeedbackComponent em src/app/features/shopping-cart/components/cart-feedback/cart-feedback.component.spec.ts

### Implementação da História de Usuário 1

- [X] T017 [US1] Implementar estado reativo, totais derivados, comando de adição, consolidação, validação de estoque e feedback tipado de CartStoreService em src/app/features/shopping-cart/state/cart-store.service.ts
- [X] T018 [P] [US1] Implementar entradas e saída de adição do componente standalone ProductCardComponent com estados acessíveis de estoque em src/app/features/shopping-cart/components/product-card/product-card.component.ts, src/app/features/shopping-cart/components/product-card/product-card.component.html e src/app/features/shopping-cart/components/product-card/product-card.component.css
- [X] T019 [US1] Implementar estados de loading, sucesso, vazio, erro e encaminhamento de adição do componente standalone ProductListComponent em src/app/features/shopping-cart/components/product-list/product-list.component.ts, src/app/features/shopping-cart/components/product-list/product-list.component.html e src/app/features/shopping-cart/components/product-list/product-list.component.css
- [X] T020 [P] [US1] Implementar componente standalone CartFeedbackComponent com anúncios acessíveis que não dependam apenas de cor em src/app/features/shopping-cart/components/cart-feedback/cart-feedback.component.ts, src/app/features/shopping-cart/components/cart-feedback/cart-feedback.component.html e src/app/features/shopping-cart/components/cart-feedback/cart-feedback.component.css
- [X] T021 [US1] Conectar carregamento de produtos, comandos de adição, feedback e estados do catálogo em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.ts e src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.html
- [X] T022 [US1] Escrever teste de integração de ShoppingCartPageComponent para adição de produtos e rejeição de produtos indisponíveis em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.spec.ts

**Ponto de verificação**: A História de Usuário 1 está funcional e pode ser testada
independentemente.

---

## Fase 4: História de Usuário 2 - Revisar carrinho e valores (Prioridade: P1)

**Objetivo**: Exibir itens consolidados, subtotais, quantidade total, preço total e
um estado vazio explícito.

**Teste independente**: Adicionar dois produtos com preços e quantidades conhecidos;
confirmar cada item, subtotal, total de unidades e preço total; então validar o
estado vazio com totais zerados.

### Testes da História de Usuário 2

- [X] T023 [P] [US2] Estender testes de CartStoreService para derivação de subtotal, contagem total de itens, preço total e carrinho vazio em src/app/features/shopping-cart/state/cart-store.service.spec.ts
- [X] T024 [P] [US2] Escrever testes de renderização de itens consolidados e tracking por identificador do produto de CartListComponent em src/app/features/shopping-cart/components/cart-list/cart-list.component.spec.ts
- [X] T025 [P] [US2] Escrever testes de renderização de produto, preço unitário, quantidade e subtotal de CartItemComponent em src/app/features/shopping-cart/components/cart-item/cart-item.component.spec.ts
- [X] T026 [P] [US2] Escrever testes de renderização de total de unidades e preço total de CartSummaryComponent em src/app/features/shopping-cart/components/cart-summary/cart-summary.component.spec.ts
- [X] T027 [P] [US2] Escrever teste de orientação acessível de CartEmptyStateComponent em src/app/features/shopping-cart/components/cart-empty-state/cart-empty-state.component.spec.ts

### Implementação da História de Usuário 2

- [X] T028 [P] [US2] Implementar contrato de exibição do componente standalone CartItemComponent em src/app/features/shopping-cart/components/cart-item/cart-item.component.ts, src/app/features/shopping-cart/components/cart-item/cart-item.component.html e src/app/features/shopping-cart/components/cart-item/cart-item.component.css
- [X] T029 [US2] Implementar renderização consolidada e tracking por identificador do produto do componente standalone CartListComponent em src/app/features/shopping-cart/components/cart-list/cart-list.component.ts, src/app/features/shopping-cart/components/cart-list/cart-list.component.html e src/app/features/shopping-cart/components/cart-list/cart-list.component.css
- [X] T030 [P] [US2] Implementar exibição de totais do componente standalone CartSummaryComponent em src/app/features/shopping-cart/components/cart-summary/cart-summary.component.ts, src/app/features/shopping-cart/components/cart-summary/cart-summary.component.html e src/app/features/shopping-cart/components/cart-summary/cart-summary.component.css
- [X] T031 [P] [US2] Implementar orientação do componente standalone CartEmptyStateComponent em src/app/features/shopping-cart/components/cart-empty-state/cart-empty-state.component.ts, src/app/features/shopping-cart/components/cart-empty-state/cart-empty-state.component.html e src/app/features/shopping-cart/components/cart-empty-state/cart-empty-state.component.css
- [X] T032 [US2] Conectar streams de itens do carrinho, resumo e estado vazio em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.ts e src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.html
- [X] T033 [US2] Estender testes de integração de ShoppingCartPageComponent para itens consolidados, subtotais, totais e estado vazio em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.spec.ts

**Ponto de verificação**: As Histórias de Usuário 1 e 2 funcionam separadamente e
em conjunto.

---

## Fase 5: História de Usuário 3 - Alterar quantidades (Prioridade: P2)

**Objetivo**: Permitir aumento e redução da quantidade de um item, respeitando o
estoque e removendo o item quando sua quantidade chegar a zero.

**Teste independente**: Adicionar um produto, aumentar e diminuir repetidamente sua
quantidade, verificar totais imediatos, confirmar que a redução de 1 para 0 remove o
item e confirmar que quantidades inválidas preservam o estado válido.

### Testes da História de Usuário 3

- [X] T034 [US3] Estender testes de CartStoreService para incremento, decremento, remoção ao chegar a zero, rejeição de quantidade negativa e preservação do limite de estoque em src/app/features/shopping-cart/state/cart-store.service.spec.ts
- [X] T035 [P] [US3] Estender testes de CartItemComponent para saídas acessíveis de aumento, redução e remoção em src/app/features/shopping-cart/components/cart-item/cart-item.component.spec.ts

### Implementação da História de Usuário 3

- [X] T036 [US3] Implementar comandos de aumento, redução, validação explícita de quantidade e remoção ao chegar a zero de CartStoreService em src/app/features/shopping-cart/state/cart-store.service.ts
- [X] T037 [US3] Adicionar controles acessíveis de quantidade e saídas a CartItemComponent em src/app/features/shopping-cart/components/cart-item/cart-item.component.ts e src/app/features/shopping-cart/components/cart-item/cart-item.component.html
- [X] T038 [US3] Encaminhar controles de quantidade por CartListComponent em src/app/features/shopping-cart/components/cart-list/cart-list.component.ts e src/app/features/shopping-cart/components/cart-list/cart-list.component.html
- [X] T039 [US3] Conectar comandos de quantidade e feedback em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.ts e src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.html
- [X] T040 [US3] Estender testes de integração de ShoppingCartPageComponent para alterações consecutivas de quantidade, remoção ao chegar a zero e atualizações inválidas rejeitadas em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.spec.ts

**Ponto de verificação**: A História de Usuário 3 está funcional independentemente,
sem regressões nas histórias anteriores.

---

## Fase 6: História de Usuário 4 - Remover itens e limpar carrinho (Prioridade: P2)

**Objetivo**: Permitir remover um item ou limpar um carrinho preenchido, mantendo
totais e estados vazios consistentes.

**Teste independente**: Adicionar vários produtos, remover um e confirmar que somente
esse item foi removido; remover o último item e confirmar o estado vazio; preencher
novamente, limpar o carrinho e confirmar os totais zerados.

### Testes da História de Usuário 4

- [X] T041 [US4] Estender testes de CartStoreService para remoção individual, remoção do último item e limpeza do carrinho em src/app/features/shopping-cart/state/cart-store.service.spec.ts
- [X] T042 [P] [US4] Estender testes de CartSummaryComponent para disponibilidade da saída de limpeza somente quando o carrinho estiver preenchido em src/app/features/shopping-cart/components/cart-summary/cart-summary.component.spec.ts

### Implementação da História de Usuário 4

- [X] T043 [US4] Implementar comandos de remoção e limpeza com feedback de CartStoreService em src/app/features/shopping-cart/state/cart-store.service.ts
- [X] T044 [P] [US4] Adicionar saída de limpeza e proteção para carrinho vazio a CartSummaryComponent em src/app/features/shopping-cart/components/cart-summary/cart-summary.component.ts e src/app/features/shopping-cart/components/cart-summary/cart-summary.component.html
- [X] T045 [US4] Conectar saídas de remoção e limpeza por CartListComponent e ShoppingCartPageComponent em src/app/features/shopping-cart/components/cart-list/cart-list.component.ts, src/app/features/shopping-cart/components/cart-list/cart-list.component.html, src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.ts e src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.html
- [X] T046 [US4] Estender testes de integração de ShoppingCartPageComponent para remoção individual, estado vazio após último item e limpeza do carrinho em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.spec.ts

**Ponto de verificação**: As quatro histórias de usuário estão funcionais
independentemente.

---

## Fase 7: Refinamento e Aspectos Transversais

**Objetivo**: Validar gates de qualidade e a experiência completa do usuário.

- [X] T047 [P] Adicionar layout responsivo de duas colunas e uma coluna para telas estreitas em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.css
- [X] T048 [P] Adicionar testes de integração de acessibilidade para operação por teclado, foco visível, nomes acessíveis e feedback anunciado em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.spec.ts
- [X] T049 [P] Adicionar fixture e validação de integração orientadas a performance para atualização visual em até 1 segundo com 100 itens distintos no carrinho em src/app/features/shopping-cart/pages/shopping-cart-page/shopping-cart-page.component.spec.ts e src/app/features/shopping-cart/testing/shopping-cart.fixtures.ts
- [X] T050 Executar testes automatizados e verificar cobertura mínima de 80% usando o script test:coverage em ./package.json
- [X] T051 Executar validação de lint e formatação automática usando os scripts lint e format:check em ./package.json
- [X] T052 Executar validação do build de produção e confirmar o orçamento máximo de 500 kB do bundle inicial usando o script build em ./package.json e a configuração em ./angular.json
- [X] T053 Executar fluxo manual de validação de teclado, layout responsivo, estados do catálogo, mutações do carrinho, restrição de estoque, transferência máxima de 500 kB ao abrir `/cart` e atualização em até 1 segundo com 100 itens sob limitação de CPU em 4 vezes em specs/001-shopping-cart/quickstart.md

---

## Dependências e Ordem de Execução

### Dependências entre Fases

- **Configuração (Fase 1)**: Não possui dependências.
- **Fundação (Fase 2)**: Depende da Configuração e bloqueia todas as histórias.
- **História de Usuário 1 (Fase 3)**: Depende da Fundação e entrega o MVP.
- **História de Usuário 2 (Fase 4)**: Depende da Fundação e integra naturalmente
  após a História 1 porque renderiza o estado criado por comandos de adição.
- **História de Usuário 3 (Fase 5)**: Depende das Histórias 1 e 2 porque controles
  de quantidade modificam e exibem itens existentes.
- **História de Usuário 4 (Fase 6)**: Depende das Histórias 1 e 2 porque comandos de
  remoção e limpeza operam sobre itens renderizados e o estado do resumo.
- **Refinamento (Fase 7)**: Depende de todas as histórias selecionadas.

### Grafo de Dependências das Histórias

```text
Configuração -> Fundação -> US1 -> US2 -> US3
                                  `-----> US4
US3 + US4 -> Refinamento
```

### Dentro de Cada História de Usuário

- Escrever testes primeiro e confirmar que falham antes da implementação.
- Implementar regras de estado antes de conectar a orquestração do container.
- Implementar contratos apresentacionais antes da integração com a página.
- Validar o teste independente antes de avançar para a próxima fase.

## Oportunidades de Paralelismo

- As tarefas T002, T003 e T004 podem executar em paralelo após T001.
- As tarefas T006, T007 e T008 podem executar em paralelo após T005.
- Os testes T013 a T016 de US1 podem executar em paralelo; T018 e T020 podem
  executar em paralelo depois que T017 começar a expor contratos.
- Os testes T023 a T027 de US2 podem executar em paralelo; T028, T030 e T031 podem
  executar em paralelo.
- O teste de componente T035 de US3 pode executar durante a escrita de T034.
- O teste de resumo T042 de US4 pode executar durante a escrita de T041.
- As tarefas de refinamento T047, T048 e T049 podem executar em paralelo.

## Exemplo de Paralelismo: História de Usuário 2

```text
Tarefa: "T024 [US2] Escrever testes de renderização e tracking de CartListComponent"
Tarefa: "T025 [US2] Escrever testes de renderização de CartItemComponent"
Tarefa: "T026 [US2] Escrever testes de totais de CartSummaryComponent"
Tarefa: "T027 [US2] Escrever teste de orientação de CartEmptyStateComponent"
```

## Estratégia de Implementação

### MVP Primeiro

1. Concluir as fases de Configuração e Fundação.
2. Concluir a História de Usuário 1.
3. Validar independentemente adição, consolidação de duplicados e rejeição por
   estoque.
4. Demonstrar o MVP antes de adicionar revisão do carrinho e controles de mutação.

### Entrega Incremental

1. Adicionar História de Usuário 2 para itens visíveis, subtotais, totais e estado
   vazio.
2. Adicionar História de Usuário 3 para alterações de quantidade.
3. Adicionar História de Usuário 4 para remoção individual e limpeza.
4. Concluir acessibilidade transversal, layout responsivo, performance, cobertura,
   lint, formatação, build e validação manual.

## Observações

- `[P]` significa que a tarefa altera arquivos diferentes e não possui dependência
  incompleta.
- Os marcadores de história preservam rastreabilidade com spec.md.
- Não introduzir biblioteca de estado global sem alterar o plano e a constituição
  com justificativa concreta.
- Manter regras de negócio em CartStoreService e fora dos templates.

