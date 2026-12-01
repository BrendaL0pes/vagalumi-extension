# Registro de uso de agentes de programação — VagaLumi

> Este documento acompanha, em paralelo ao workload de desenvolvimento do produto, como o uso de agentes de IA (Claude Code / Claude) foi conduzido no projeto VagaLumi. Objetivo: servir de peça de portfólio sobre orquestração de agentes de IA em engenharia de software — não é o mesmo documento que `workload.md` (esforço de construção do produto).
>
> Princípio: registrar apenas o que de fato aconteceu, sem inventar sessões ou resultados — mesmo princípio de não fabricação de evidências do próprio VagaLumi.

## Estrutura de referência

```text
07-ai-agent-workflow/
├── agent-usage-log.md        ← este arquivo: registro por sessão/tarefa
├── prompting-decisions.md    ← decisões sobre como conduzir o agente (ainda não criado)
├── review-and-corrections.md ← casos de discordância/correção da IA (ainda não criado)
└── metrics.md                ← números consolidados (ainda não criado)
```

## Campos do log

| Campo | Descrição |
| --- | --- |
| ID | Identificador da sessão/tarefa |
| Tarefa | O que foi delegado ao agente |
| Modo de condução | Autônomo, supervisionado, pair-programming, pergunta pontual |
| Prompt inicial (resumo) | O que foi pedido |
| Contribuição do agente | Código gerado, decisão arquitetural, refatoração, debug, planejamento |
| Intervenção humana | Nenhuma / ajuste leve / correção significativa / rejeitado |
| Observação | O que isso revelou sobre uso eficaz de agentes |

## Log de sessões

| ID | Tarefa | Modo de condução | Prompt inicial (resumo) | Contribuição do agente | Intervenção humana | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| AG-001 | Esclarecer escopo de memória entre chats do Project | Pergunta pontual | “Se eu mencionar conversa de outro chat do projeto, vc vai saber?” | Explicação do funcionamento da memória vinculada ao Project | Nenhuma | Decisão de design de uso: confirmar antes de assumir contexto implícito entre chats |
| AG-002 | Estruturar documentação de workload do VagaLumi pro portfólio | Supervisionado | Trouxe recomendação externa pedindo estrutura de docs, workload.md, ADRs, métricas | Proposta de estrutura de diretórios, templates de tarefa, ADR de exemplo, métricas de portfólio | Nenhuma ainda (proposta aceita, arquivos ainda não criados) | Esforço de planejamento/discovery, não geração de código |
| AG-003 | Criar estrutura paralela para registrar uso de agentes de programação | Pair-planning | “Quero registrar o workload pra colocar no portfólio de uso de agentes de programação” | Desenho do esquema `07-ai-agent-workflow/` + tabela de log + métricas específicas de colaboração humano-IA | Pediu que o exemplo fosse preenchido com dados reais, não fictícios — correção de rumo | Momento recursivo: o agente documentando seu próprio uso |

## Observação honesta sobre o estado atual

Até o momento (01/12/2026), todas as sessões registradas foram de **discovery e planejamento em texto** — nenhuma linha de código foi escrita e nenhum arquivo de código do projeto foi criado ainda. Isso é esperado no início: o uso de agente tende a ser mais consultivo do que gerador nessa fase. A expectativa é que, a partir do backlog inicial (VA-001 em diante), comecem a aparecer sessões “Autônomo”/“Supervisionado” com geração real de código, correção de bugs e revisão de PRs — e as métricas de `metrics.md` (taxa de aceitação de código, tempo economizado, casos de correção de decisões do agente) passam a fazer sentido a partir daí.

**Próximo passo:** ao iniciar VA-001 (importar currículo Markdown) com apoio de agente, abrir a primeira entrada real de sessão de código neste log.
