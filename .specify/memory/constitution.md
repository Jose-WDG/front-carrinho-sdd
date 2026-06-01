<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Added principles:
  - I. Qualidade de Codigo
  - II. Arquitetura Angular
  - III. Testes Automatizados
  - IV. Experiencia do Usuario Consistente
  - V. Performance Orientada por Medicao
  - VI. Desenvolvimento Guiado por Especificacao
  - VII. Simplicidade Acima da Complexidade
  - VIII. Definicao de Pronto
- Added sections:
  - Padroes Tecnicos Obrigatorios
  - Fluxo de Desenvolvimento e Revisao
- Removed sections: none (initial constitution)
- Templates requiring updates:
  - updated: .specify/templates/plan-template.md
  - updated: .specify/templates/spec-template.md
  - updated: .specify/templates/tasks-template.md
  - updated: .agents/skills/speckit-tasks/SKILL.md
  - reviewed: .specify/templates/checklist-template.md
- Follow-up TODOs: none
-->
# Carrinho de Compras Frontend Constitution

## Core Principles

### I. Qualidade de Codigo
Todo codigo DEVE seguir Clean Code e aplicar SOLID quando isso reduzir acoplamento e
melhorar manutencao. Componentes DEVEM ser pequenos, coesos e ter responsabilidade
unica. A composicao DEVE ser preferida a heranca, duplicacao DEVE ser removida quando
representar a mesma regra e nomes DEVEM ser claros, descritivos e consistentes.
Regras de negocio NAO DEVEM ser implementadas em templates. Apresentacao, estado e
acesso a dados DEVEM permanecer separados. Modelos, contratos e interfaces DEVEM
usar tipagem forte. A estrutura de pastas DEVE ser consistente e previsivel. Todo
codigo DEVE passar por lint e formatacao automatica.

### II. Arquitetura Angular
A aplicacao DEVE utilizar Standalone Components e seguir o Angular Style Guide
oficial. Componentes container (smart) DEVEM orquestrar estado e integracoes;
componentes apresentacionais (dumb) DEVEM focar renderizacao e interacao. A
comunicacao entre componentes DEVE priorizar `@Input` e `@Output`. Regras de negocio
DEVEM residir em services ou casos de uso. Componentes NAO DEVEM realizar chamadas
HTTP diretamente. Injecao de dependencia DEVE ser usada de forma consistente.
Componentes DEVEM favorecer desacoplamento, reutilizacao e composicao.

### III. Testes Automatizados
Toda regra de negocio DEVE possuir testes automatizados. Services, utilitarios e
casos de uso DEVEM possuir testes unitarios. Fluxos criticos do usuario DEVEM
possuir testes de integracao. A cobertura automatizada DEVE ser de pelo menos 80%.
Testes DEVEM ser deterministicos, independentes e organizados em Arrange, Act e
Assert. Dependencias externas DEVEM ser simuladas com mocks ou stubs. Criterios de
aceite e cenarios de teste DEVEM existir antes da implementacao.

### IV. Experiencia do Usuario Consistente
Toda interacao DEVE fornecer feedback visual adequado. Estados de carregamento,
sucesso, vazio e erro DEVEM ser tratados explicitamente quando aplicaveis.
Formularios DEVEM apresentar validacoes claras. Navegacao, mensagens e interacoes
DEVEM ser consistentes, simples e previsiveis. Mensagens de erro DEVEM ser claras,
amigaveis e acionaveis. Acessibilidade conforme WCAG e responsividade DEVEM ser
consideradas desde a especificacao e validadas antes da conclusao.

### V. Performance Orientada por Medicao
Requisitos de performance DEVEM ser documentados nas especificacoes. Funcionalidades
e rotas DEVEM usar lazy loading quando aplicavel. Listas DEVEM usar `trackBy` quando
isso evitar renderizacoes desnecessarias. Estrategias de change detection DEVEM ser
otimizadas quando medicoes demonstrarem necessidade. O bundle final DEVE ser
mantido enxuto e a experiencia em dispositivos de baixa capacidade DEVE ser
validada. Otimizacoes prematuras NAO DEVEM ser introduzidas.

### VI. Desenvolvimento Guiado por Especificacao
Nenhuma implementacao PODE comecar sem especificacao aprovada. Cada funcionalidade
DEVE registrar contexto de negocio, requisitos funcionais, criterios de aceite,
casos de borda e cenarios de teste. A especificacao e a fonte unica da verdade.
Mudancas de comportamento EXIGEM atualizacao previa da especificacao. Decisoes
arquiteturais relevantes DEVEM ser documentadas e requisitos DEVEM ser revisados
antes da implementacao.

### VII. Simplicidade Acima da Complexidade
A solucao mais simples que atenda aos requisitos DEVE ser priorizada. Abstracoes,
estruturas genericas e bibliotecas de gerenciamento de estado somente PODEM ser
introduzidas quando uma necessidade concreta estiver documentada. Clareza,
legibilidade e manutencao futura DEVEM prevalecer sobre sofisticacao tecnica.
Overengineering DEVE ser evitado.

### VIII. Definicao de Pronto
Uma funcionalidade somente PODE ser considerada concluida quando sua especificacao
estiver aprovada, todos os criterios de aceite forem atendidos, os testes estiverem
implementados e aprovados, o lint estiver sem erros, a formatacao automatica tiver
sido aplicada, a documentacao necessaria estiver atualizada e nao existirem defeitos
criticos conhecidos. A aderencia a esta constituicao e os requisitos de
acessibilidade e performance DEVEM ser validados.

## Padroes Tecnicos Obrigatorios

- O frontend DEVE ser desenvolvido com Angular e Standalone Components.
- A estrutura DEVE separar apresentacao, estado, services ou casos de uso e acesso
  a dados.
- Chamadas HTTP DEVEM ficar em camadas de acesso a dados injetadas, nunca em
  componentes.
- Cada especificacao DEVE explicitar requisitos de UX, acessibilidade e performance
  aplicaveis.
- Lint, formatacao automatica, testes e cobertura minima de 80% SAO gates de
  qualidade obrigatorios.

## Fluxo de Desenvolvimento e Revisao

1. Criar ou atualizar a especificacao e obter aprovacao antes da implementacao.
2. Revisar contexto de negocio, requisitos, criterios de aceite, casos de borda,
   cenarios de teste, UX, acessibilidade e performance.
3. Registrar no plano as decisoes arquiteturais e justificar qualquer complexidade
   adicional.
4. Criar testes antes ou junto da implementacao de cada comportamento.
5. Validar criterios de aceite, testes, cobertura, lint, formatacao, acessibilidade
   e performance antes de declarar a funcionalidade pronta.

## Governance

Esta constituicao prevalece sobre praticas locais conflitantes. Alteracoes EXIGEM
documentacao da motivacao, avaliacao de impacto nos templates e aprovacao explicita.
O versionamento segue SemVer: MAJOR para remocoes ou redefinicoes incompativeis de
principios, MINOR para novos principios ou expansoes materiais e PATCH para
clarificacoes sem mudanca semantica. Cada especificacao, plano, lista de tarefas e
revisao DEVE verificar conformidade com esta constituicao. Excecoes DEVEM ser
documentadas no plano, justificadas por necessidade concreta e acompanhadas da
alternativa mais simples considerada.

**Version**: 1.0.0 | **Ratified**: 2026-06-01 | **Last Amended**: 2026-06-01
