# Research: Carrinho de Compras

## Angular Stable Version

**Decision**: Usar Angular `21.2.15`, versao retornada pela tag `latest` de
`@angular/core` no registro npm em 2026-06-01.

**Rationale**: A aplicacao deve iniciar na versao estavel mais recente. A pagina
oficial de releases indica Angular `v22.0` para a semana de 2026-06-01, mas a tag
estavel publicada ainda aponta para `21.2.15`.

**Alternatives considered**: Angular `22.0` nao foi adotado porque a publicacao
estavel ainda nao estava disponivel durante o planejamento. Angular `20.x` foi
descartado por estar em LTS e nao ser a versao estavel mais recente.

**Sources**:
- [Angular versioning and releases](https://angular.dev/reference/releases)
- [Angular version compatibility](https://angular.dev/reference/versions)
- [`@angular/core` latest registry entry](https://registry.npmjs.org/@angular/core/latest)

## TypeScript And RxJS Compatibility

**Decision**: Usar TypeScript `>=5.9 <6.0` e RxJS `^7.4.0`.

**Rationale**: Esses intervalos sao compativeis com Angular `21.0.x` segundo a
documentacao oficial. O bootstrap deve resolver patches compativeis atuais.

**Alternatives considered**: TypeScript `6.x` foi descartado por nao constar no
intervalo suportado. RxJS `6.x` permanece compativel, mas `7.x` e preferido para um
projeto novo.

**Source**:
- [Angular version compatibility](https://angular.dev/reference/versions)

## Local State Management

**Decision**: Manter o estado do carrinho em um service reativo local com RxJS.

**Rationale**: O carrinho possui um agregado pequeno e regras coesas. Um service
reativo centraliza mutacoes, expoe valores derivados e evita dependencia adicional.

**Alternatives considered**: NgRx, Akita e NGXS foram descartados porque adicionam
conceitos e dependencias sem necessidade comprovada. Estado mantido diretamente em
componentes foi descartado porque dispersa regras e dificulta consistencia.

## Feature Folder Organization

**Decision**: Usar organizacao por feature com subpastas `models`, `data-access`,
`state`, `pages`, `components` e `testing`.

**Rationale**: Mantem responsabilidades proximas do dominio e torna a navegacao
previsivel. `core` e `shared` ficam reservados para codigo realmente transversal.

**Alternatives considered**: Pastas globais por tipo tecnico foram descartadas
porque dispersam uma feature pequena. Uma arquitetura em camadas genericas foi
descartada por antecipar abstracoes.

## Routing And Loading

**Decision**: Carregar `/cart` sob demanda e exibir catalogo e carrinho na mesma
pagina responsiva.

**Rationale**: O fluxo principal permanece direto, e o carregamento sob demanda
atende ao gate de performance sem criar navegacao desnecessaria.

**Alternatives considered**: Rotas separadas para catalogo e carrinho foram
descartadas porque aumentam passos. Carregamento imediato de toda a feature foi
descartado porque nao traz vantagem para o bootstrap da aplicacao.

## Automated Testing

**Decision**: Usar Jest para testes unitarios e de integracao de componentes.

**Rationale**: Jest permite execucao simples e deterministica sem depender de um
navegador durante a maior parte da suite.

**Alternatives considered**: Jasmine e Karma sao aceitaveis, mas foram descartados
para reduzir atrito operacional no projeto novo.
