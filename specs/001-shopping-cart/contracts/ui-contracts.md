# UI Contracts: Carrinho de Compras

## Product List

**Inputs**:
- Lista somente leitura de produtos.
- Estado de carregamento.
- Mensagem de erro opcional.

**Outputs**:
- Solicitacao para adicionar um produto pelo identificador.

**States**:
- Loading: informar carregamento do catalogo.
- Success: exibir produtos disponiveis.
- Empty: informar ausencia de produtos.
- Error: informar falha e orientar nova tentativa.

## Cart Item

**Inputs**:
- Produto, quantidade e subtotal atuais.

**Outputs**:
- Solicitacao para aumentar quantidade.
- Solicitacao para diminuir quantidade.
- Solicitacao para remover item.

**Accessibility**:
- Cada controle deve ter nome acessivel associado ao produto.
- A quantidade atual e o subtotal devem permanecer perceptiveis.

## Cart Summary

**Inputs**:
- Quantidade total de unidades.
- Valor total.
- Indicacao de carrinho vazio.

**Outputs**:
- Solicitacao para limpar o carrinho preenchido.

## Cart Feedback

**Inputs**:
- Mensagem de sucesso, erro ou restricao.

**Behavior**:
- Anunciar mudancas relevantes de forma acessivel.
- Nao depender exclusivamente de cor.
- Preservar o contexto atual da pagina.

## Shopping Cart Page

**Responsibilities**:
- Coordenar catalogo, carrinho, estados de loading e feedback.
- Encaminhar comandos de usuario ao estado local.
- Nao conter regras de calculo em template.

## Route Contract

| Path | Result |
|------|--------|
| `/cart` | Exibir pagina de catalogo e carrinho |
| `/` | Redirecionar para `/cart` |
| Qualquer rota desconhecida | Redirecionar para `/cart` |
