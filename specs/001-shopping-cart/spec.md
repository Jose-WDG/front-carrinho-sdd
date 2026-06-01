# Feature Specification: Carrinho de Compras

**Feature Branch**: `001-shopping-cart`

**Created**: 2026-06-01

**Status**: Approved

**Approved**: 2026-06-01

**Input**: User description: "Criar uma funcionalidade de Carrinho de Compras de
um e-commerce para adicionar produtos, visualizar itens, alterar quantidades,
remover produtos e acompanhar totais antes da finalizacao do pedido."

## Business Context *(mandatory)*

- **Problem**: Usuarios precisam selecionar produtos e revisar o valor acumulado
  antes de iniciar a finalizacao do pedido, sem inconsistencias entre itens,
  quantidades e valores.
- **Value**: Permitir que usuarios montem e ajustem sua intencao de compra com
  confianca, recebendo feedback claro para cada acao e restricao.
- **Scope**: Inclui visualizacao de produtos disponiveis, inclusao de produtos,
  consolidacao de itens repetidos, alteracao de quantidades, remocao de itens,
  limpeza do carrinho e exibicao imediata de quantidades, subtotais e total.
  Finalizacao do pedido, pagamento, entrega, descontos, autenticacao e persistencia
  entre sessoes nao fazem parte desta funcionalidade.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Adicionar produtos ao carrinho (Priority: P1)

Como usuario, quero visualizar produtos disponiveis e adiciona-los ao carrinho para
montar minha selecao de compra.

**Why this priority**: Sem inclusao de produtos, o carrinho nao entrega valor ao
usuario.

**Independent Test**: Pode ser validado exibindo um produto disponivel, adicionando-o
ao carrinho e confirmando item, quantidade, subtotal, quantidade total e valor total.

**Acceptance Scenarios**:

1. **Given** um carrinho vazio e um produto disponivel com estoque, **When** o
   usuario adiciona o produto, **Then** o carrinho exibe o produto com quantidade 1,
   subtotal igual ao preco unitario, quantidade total 1 e total igual ao subtotal.
2. **Given** um produto ja presente no carrinho e estoque suficiente, **When** o
   usuario adiciona novamente o mesmo produto, **Then** o carrinho mantem um unico
   item para o produto e incrementa sua quantidade em 1.
3. **Given** um produto sem estoque disponivel, **When** o usuario tenta adiciona-lo,
   **Then** o carrinho permanece inalterado e informa claramente que o produto esta
   indisponivel.
4. **Given** um produto com estoque limitado ja presente no carrinho, **When** o
   usuario tenta adicionar uma unidade acima do estoque disponivel, **Then** o
   carrinho permanece com a quantidade maxima permitida e informa a restricao.

---

### User Story 2 - Revisar carrinho e valores (Priority: P1)

Como usuario, quero visualizar os itens selecionados e os valores calculados para
acompanhar o custo atual da compra.

**Why this priority**: A confianca no carrinho depende da consistencia entre
produtos, quantidades, subtotais e valor total.

**Independent Test**: Pode ser validado com dois produtos de precos e quantidades
conhecidos, conferindo os subtotais, a quantidade total de unidades e o valor total.

**Acceptance Scenarios**:

1. **Given** um carrinho com produtos selecionados, **When** o usuario visualiza o
   carrinho, **Then** cada item exibe produto, preco unitario, quantidade e subtotal.
2. **Given** um carrinho com produtos selecionados, **When** o usuario visualiza o
   resumo, **Then** o sistema exibe a quantidade total de unidades e a soma exata
   dos subtotais.
3. **Given** um carrinho vazio, **When** o usuario visualiza o carrinho, **Then** o
   sistema exibe um estado vazio claro, quantidade total 0 e valor total zero.

---

### User Story 3 - Alterar quantidades (Priority: P2)

Como usuario, quero aumentar ou diminuir a quantidade de um item para ajustar minha
selecao de compra.

**Why this priority**: Ajustes de quantidade sao essenciais para corrigir ou
refinar uma compra antes da finalizacao.

**Independent Test**: Pode ser validado adicionando um produto, alterando sua
quantidade varias vezes e conferindo a atualizacao imediata dos valores.

**Acceptance Scenarios**:

1. **Given** um item no carrinho com estoque adicional disponivel, **When** o
   usuario aumenta sua quantidade, **Then** quantidade, subtotal, quantidade total
   e total sao atualizados imediatamente.
2. **Given** um item com quantidade maior que 1, **When** o usuario diminui sua
   quantidade, **Then** quantidade, subtotal, quantidade total e total sao
   atualizados imediatamente.
3. **Given** um item com quantidade 1, **When** o usuario diminui sua quantidade,
   **Then** o item e removido e os totais sao atualizados imediatamente.
4. **Given** um item no limite de estoque, **When** o usuario tenta aumentar sua
   quantidade, **Then** o carrinho permanece inalterado e informa a restricao.
5. **Given** qualquer item no carrinho, **When** ocorre uma tentativa de definir
   quantidade negativa, **Then** o carrinho permanece em estado valido e informa
   que a quantidade solicitada nao e permitida.

---

### User Story 4 - Remover itens e limpar carrinho (Priority: P2)

Como usuario, quero remover um produto ou limpar todo o carrinho para descartar
itens que nao desejo comprar.

**Why this priority**: O usuario precisa conseguir desfazer escolhas de forma
previsivel e sem deixar valores incorretos.

**Independent Test**: Pode ser validado removendo um item entre varios produtos e,
depois, limpando os itens restantes.

**Acceptance Scenarios**:

1. **Given** um carrinho com mais de um item, **When** o usuario remove um produto,
   **Then** somente esse item e removido e os totais sao recalculados imediatamente.
2. **Given** um carrinho com um unico item, **When** o usuario remove esse produto,
   **Then** o carrinho passa a exibir seu estado vazio.
3. **Given** um carrinho com itens, **When** o usuario solicita limpar o carrinho,
   **Then** todos os itens sao removidos, a quantidade total passa a 0 e o valor
   total passa a zero.
4. **Given** um carrinho vazio, **When** o usuario o visualiza, **Then** a interface
   nao oferece a limpeza como uma acao necessaria.

### Edge Cases

- Adicionar um produto ja existente consolida o item e incrementa sua quantidade.
- Remover o ultimo item leva o carrinho ao estado vazio com totais zerados.
- Um carrinho vazio apresenta mensagem orientativa e nao exibe valores obsoletos.
- Produto com estoque esgotado nao pode ser incluido.
- Quantidade negativa nao pode ser aplicada.
- Quantidade superior ao estoque disponivel nao pode ser aplicada.
- Multiplas alteracoes consecutivas preservam a consistencia dos valores.
- A reducao da quantidade de 1 para 0 remove o item em vez de mante-lo com
  quantidade invalida.

## User Experience Requirements *(mandatory)*

- **UX-001**: O sistema MUST fornecer feedback visual imediato ao adicionar,
  atualizar, remover ou limpar itens.
- **UX-002**: O sistema MUST apresentar explicitamente os estados de lista de
  produtos disponivel, carrinho preenchido, carrinho vazio e acao rejeitada por
  restricao.
- **UX-003**: O sistema MUST informar restricoes com mensagens claras, amigaveis e
  acionaveis, incluindo indisponibilidade e limite de estoque.
- **UX-004**: O sistema MUST manter as acoes principais compreensiveis e utilizaveis
  em telas pequenas e grandes.
- **UX-005**: O sistema MUST permitir identificar controles, mensagens e mudancas
  relevantes por meios acessiveis, sem depender exclusivamente de cor.
- **UX-006**: O sistema MUST atualizar o carrinho sem recarregar a pagina.

## Performance Requirements *(mandatory)*

- **PERF-001**: Alteracoes no carrinho MUST refletir itens e valores atualizados
  visualmente em ate 1 segundo apos a acao do usuario.
- **PERF-002**: A experiencia MUST permanecer responsiva e sem atraso perceptivel
  em um carrinho com ate 100 itens distintos.
- **PERF-003**: A atualizacao de um item MUST preservar a navegacao e o contexto
  atual do usuario.
- **PERF-004**: Os recursos necessarios para abrir a pagina do carrinho MUST
  respeitar um orcamento total de transferencia de ate 500 kB, desconsiderando os
  dados variaveis do catalogo.
- **PERF-005**: Em um dispositivo de baixa capacidade ou ambiente equivalente com
  CPU limitada em 4 vezes, as alteracoes locais do carrinho com ate 100 itens
  distintos MUST permanecer utilizaveis e apresentar valores atualizados em ate
  1 segundo.

## Architectural Decisions *(mandatory)*

- **Decision**: Esta especificacao define exclusivamente o comportamento observavel
  do carrinho durante a jornada anterior a finalizacao do pedido.
- **Rationale**: Limitar o escopo ao carrinho mantem a funcionalidade simples e
  verificavel sem antecipar regras de checkout, pagamento, entrega ou persistencia
  entre sessoes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST exibir uma lista de produtos disponiveis para selecao.
- **FR-002**: O usuario MUST poder adicionar ao carrinho um produto disponivel.
- **FR-003**: O sistema MUST consolidar inclusoes repetidas do mesmo produto em um
  unico item com quantidade atualizada.
- **FR-004**: O sistema MUST impedir a inclusao de produtos sem estoque disponivel.
- **FR-005**: O usuario MUST poder aumentar a quantidade de um item ate o limite de
  estoque disponivel.
- **FR-006**: O usuario MUST poder diminuir a quantidade de um item.
- **FR-007**: O sistema MUST considerar 1 como a quantidade minima de um item
  mantido no carrinho.
- **FR-008**: O sistema MUST remover o item quando sua quantidade for reduzida de 1
  para 0.
- **FR-009**: O sistema MUST impedir a aplicacao de quantidades negativas.
- **FR-010**: O sistema MUST impedir quantidades superiores ao estoque disponivel.
- **FR-011**: O usuario MUST poder remover individualmente qualquer item do
  carrinho.
- **FR-012**: O usuario MUST poder limpar completamente um carrinho preenchido.
- **FR-013**: O sistema MUST exibir a quantidade total de unidades presentes no
  carrinho.
- **FR-014**: O sistema MUST calcular o subtotal de cada item multiplicando preco
  unitario pela quantidade.
- **FR-015**: O sistema MUST calcular o valor total pela soma dos subtotais.
- **FR-016**: O sistema MUST atualizar imediatamente itens, quantidades, subtotais,
  quantidade total e valor total apos qualquer alteracao aceita.
- **FR-017**: O sistema MUST manter o carrinho inalterado quando rejeitar uma acao.
- **FR-018**: O sistema MUST informar ao usuario quando uma acao for rejeitada por
  indisponibilidade, limite de estoque ou quantidade invalida.
- **FR-019**: O sistema MUST exibir estado vazio, quantidade total 0 e valor total
  zero quando nao houver itens no carrinho.
- **FR-020**: O sistema MUST preservar consistencia apos multiplas alteracoes
  consecutivas.

### Key Entities *(include if feature involves data)*

- **Produto**: Item disponivel para selecao, identificado de forma unica, com nome,
  preco unitario e quantidade disponivel em estoque.
- **Item do Carrinho**: Representa um produto selecionado, sua quantidade atual e
  seu subtotal calculado.
- **Carrinho**: Conjunto consolidado de itens selecionados, com quantidade total de
  unidades e valor total calculado.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 100% dos cenarios de inclusao, alteracao, remocao e limpeza, os
  subtotais e o total exibidos correspondem exatamente ao estado atual do carrinho.
- **SC-002**: Em 100% das tentativas de exceder o estoque ou usar quantidade
  invalida, o carrinho permanece consistente e o usuario recebe feedback claro.
- **SC-003**: Usuarios conseguem adicionar um produto, alterar sua quantidade e
  remove-lo sem recarregar a pagina.
- **SC-004**: Cada acao aceita no carrinho apresenta valores atualizados
  visualmente em ate 1 segundo.
- **SC-005**: O carrinho permanece utilizavel e responsivo com ate 100 itens
  distintos.
- **SC-006**: Todos os fluxos principais podem ser concluidos em telas pequenas e
  grandes sem perda de informacao ou indisponibilidade de acoes essenciais.
- **SC-007**: A pagina do carrinho respeita o orcamento total de transferencia de
  ate 500 kB para seus recursos, desconsiderando os dados variaveis do catalogo.
- **SC-008**: Com CPU limitada em 4 vezes e ate 100 itens distintos, cada alteracao
  local do carrinho apresenta os valores atualizados em ate 1 segundo.

## Assumptions

- O catalogo fornece produtos com identificador unico, nome, preco unitario e
  quantidade disponivel em estoque.
- Os precos exibidos na lista de produtos sao os valores usados no carrinho durante
  a sessao atual.
- O carrinho representa a selecao anterior a finalizacao do pedido e nao reserva
  estoque.
- A persistencia do carrinho entre sessoes nao faz parte deste escopo.
- Descontos, cupons, frete, impostos adicionais e regras de pagamento ficam fora
  deste escopo.
- Quando a quantidade e reduzida de 1 para 0, a remocao ocorre imediatamente, sem
  confirmacao adicional.
- Ao limpar um carrinho preenchido, a acao remove todos os itens imediatamente e
  fornece feedback visual.
