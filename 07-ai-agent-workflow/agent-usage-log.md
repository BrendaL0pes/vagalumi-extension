# Registro de uso do Codex — VagaLumi

> Este documento registra como o Codex foi usado nas tarefas de engenharia de software do VagaLumi. Ele acompanha o processo de colaboração com o agente, em paralelo ao `workload.md`, que mede o esforço de construção do produto.
>
> Princípio: registrar apenas o que de fato aconteceu, sem inventar sessões ou resultados — o mesmo compromisso de não fabricar evidências aplicado ao VagaLumi.

## Estrutura de referência

```text
07-ai-agent-workflow/
├── agent-usage-log.md        ← registro por sessão/tarefa
├── prompting-decisions.md    ← decisões sobre como conduzir o Codex (ainda não criado)
├── review-and-corrections.md ← casos de discordância/correção do Codex (ainda não criado)
└── metrics.md                ← números consolidados (ainda não criado)
```

## Campos do log

| Campo | Descrição |
| --- | --- |
| ID | Identificador da sessão/tarefa |
| Tarefa | O que foi solicitado ao Codex |
| Modo de condução | Autônomo, supervisionado, pair-programming ou pergunta pontual |
| Prompt inicial (resumo) | O que foi pedido |
| Contribuição do Codex | Código, decisão técnica, refatoração, depuração ou documentação |
| Intervenção humana | Nenhuma, ajuste leve, correção significativa ou rejeição |
| Observação | O que a interação revelou sobre o uso do Codex |

## Log de sessões

| ID | Tarefa | Modo de condução | Prompt inicial (resumo) | Contribuição do Codex | Intervenção humana | Observação |
| --- | --- | --- | --- | --- | --- | --- |
| CDX-001 | Corrigir falha de build causada por import incompatível com WXT | Supervisionado | Compartilhou a mensagem de erro do Vite/Rolldown | Localizou o import não exportado, corrigiu o subpath para `wxt/utils/content-script-ui/shadow-root` e confirmou a build | Nenhuma após a correção | Um erro curto e específico permitiu identificar a incompatibilidade e validar o ajuste com a build |
| CDX-002 | Criar página local para testar a extensão | Supervisionado | Pediu uma página HTML simples com campos de candidatura | Criou `test-candidatura.html` com campos comuns para detecção | Nenhuma | Um artefato local facilita validar o fluxo sem depender de um site de candidatura externo |
| CDX-003 | Implementar detecção de campos dinâmicos | Supervisionado | Pediu para ler a documentação e continuar a implementação | Implementou `MutationObserver` com debounce, atualização da lista e preservação das seleções; atualizou a documentação | Nenhuma; a documentação serviu de escopo | O roadmap orientou uma próxima tarefa concreta, sem avançar para backend ou IA fora do MVP |
| CDX-004 | Criar perfil fictício e formulário de candidatura abrangente | Supervisionado | Forneceu o perfil de Marina Costa Almeida e cenários para testar | Criou o módulo de dados mock, ampliou os tipos e classificadores, montou um formulário local com perguntas abertas e campo dinâmico, e reorganizou a documentação | Nenhuma correção posterior; o perfil e os cenários foram definidos pela pessoa usuária | Dados estruturados e formulário controlado permitem testar preenchimento sem transmitir informações |
| CDX-005 | Criar e publicar o repositório no GitHub | Supervisionado | Pediu para enviar o projeto ao GitHub e, em seguida, criar um repositório | Inicializou Git, criou o repositório privado `BrendaL0pes/vagalumi-extension`, fez o commit inicial e enviou a branch `main` | A pessoa usuária especificou a criação do repositório | O conector não oferecia criação de repositório; o Codex verificou e usou o GitHub CLI autenticado disponível no ambiente |
| CDX-006 | Registrar o uso do Codex no projeto | Supervisionado | Forneceu a estrutura do registro de agentes e depois pediu para trocar o escopo para Codex | Criou este arquivo e substituiu as sessões de exemplo por tarefas observadas nesta conversa | Correção de escopo: trocar Claude/Claude Code por Codex | O registro de uso do agente também precisa ser revisado como qualquer outra documentação factual |

## Estado atual

Em 01/12/2026, as sessões listadas incluem trabalho de descoberta e implementação. O Codex contribuiu com correção de build, criação de páginas de teste, atualização de detecção, dados mock, documentação e publicação do repositório. `npm run typecheck` e `npm run build` passaram após as alterações do perfil de teste. Não foram executados testes automatizados.

As métricas de `metrics.md` ainda não foram criadas; não há números de tempo economizado ou taxa de aceitação medidos. O próximo passo de produto registrado na documentação é adicionar testes unitários para a classificação e detecção.
