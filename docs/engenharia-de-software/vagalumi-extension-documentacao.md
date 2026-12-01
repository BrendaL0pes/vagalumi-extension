# VagaLumi — Documentação da extensão

> **Status:** MVP inicial  
> **Plataforma-alvo:** navegadores Chromium  
> **Tecnologias:** WXT, TypeScript, Chrome Extension Manifest V3  
> **Experiência:** interface *in-page* (painel flutuante dentro da página)

---

## 1. Visão geral

A extensão VagaLumi é a parte do produto responsável por interagir com páginas de candidatura a vagas. Seu objetivo é identificar campos de formulários, relacioná-los a informações do perfil profissional e, futuramente, sugerir respostas contextualizadas para o usuário revisar e preencher.

A extensão não substitui a aplicação web VagaLumi. A aplicação principal continua sendo responsável pelo cadastro e gerenciamento do perfil profissional, enquanto a extensão atua diretamente no navegador.

### Objetivo do MVP

Validar o fluxo básico de interação com formulários:

1. Injetar uma interface do VagaLumi na página atual.
2. Identificar campos HTML editáveis.
3. Classificar os campos reconhecidos.
4. Exibir os campos encontrados em um painel.
5. Permitir selecionar campos e testar o preenchimento com dados fictícios.

**O MVP não envia formulários, não consulta uma API e não utiliza IA.**

---

## 2. Escopo funcional

### Funcionalidades implementadas

| Funcionalidade | Descrição |
|---|---|
| Interface *in-page* | Botão flutuante que abre um painel dentro da página visitada |
| Isolamento visual | Shadow DOM para reduzir conflitos com o CSS do site |
| Detecção | Identificação de `input`, `textarea` e `select` |
| Filtros | Ignora campos desabilitados, somente leitura, ocultos e alguns tipos não destinados à entrada textual |
| Classificação | Tenta identificar a finalidade do campo por atributos HTML e rótulos |
| Seleção | Permite selecionar os campos reconhecidos |
| Preenchimento demonstrativo | Preenche campos selecionados com o perfil fictício Marina Costa Almeida |
| Reexame | Permite executar novamente a detecção após alterações na página |

### Fora do escopo atual

- Login e autenticação do usuário.
- Comunicação com o backend Spring Boot.
- Consulta ao perfil profissional armazenado no VagaLumi.
- Geração de respostas por IA.
- Suporte garantido a componentes de formulário personalizados.
- Detecção automática contínua de alterações no DOM.
- Envio automático de candidaturas.
- Publicação nas lojas de extensões.

---

## 3. Arquitetura

A extensão é executada no navegador e utiliza um *content script* para observar e interagir com a página visitada.

```text
┌──────────────────────────────────────────────┐
│              Página de candidatura           │
│                                              │
│  Campos HTML: input, textarea, select         │
│                     ▲                        │
│                     │ lê / preenche           │
│  ┌──────────────────┴─────────────────────┐   │
│  │          Content Script                │   │
│  │                                        │   │
│  │  ┌────────────────┐  ┌──────────────┐  │   │
│  │  │ Detecção de    │  │ Interface    │  │   │
│  │  │ campos         │  │ in-page      │  │   │
│  │  └────────────────┘  └──────────────┘  │   │
│  └────────────────────────────────────────┘   │
└──────────────────────────────────────────────┘
```

### Componentes

**WXT**

Framework utilizado para estruturar, desenvolver e compilar a extensão. Ele organiza os pontos de entrada e gera os arquivos necessários para o navegador.

**Manifest V3**

Modelo de extensão utilizado pelos navegadores Chromium atuais. Define metadados, pontos de entrada, permissões e regras de execução.

**Content script**

Código executado no contexto da página visitada, com acesso ao DOM permitido pela plataforma de extensões. É responsável por localizar os campos e inserir a interface do VagaLumi.

**Shadow DOM**

Tecnologia utilizada para encapsular a interface da extensão. O objetivo é reduzir interferências entre os estilos do site visitado e os estilos do painel.

**Módulo de detecção**

Funções responsáveis por encontrar campos elegíveis, extrair rótulos e classificar sua finalidade.

### Arquitetura futura com backend

Quando a integração for implementada, a comunicação deverá seguir este fluxo:

```text
Extensão Chromium
       │
       │ campos identificados + contexto necessário
       ▼
API REST — Spring Boot
       │
       ├── autenticação e autorização
       ├── consulta ao perfil profissional
       ├── seleção de informações relevantes
       ├── integração com provedor de IA
       └── validação das respostas
       │
       ▼
Sugestões retornadas à extensão
       │
       ▼
Revisão e confirmação pelo usuário
       │
       ▼
Preenchimento dos campos selecionados
```

A extensão não deve acessar o banco de dados diretamente nem armazenar chaves privadas de provedores de IA.

---

## 4. Estrutura do projeto

Estrutura planejada para o MVP:

```text
vagalumi-extension/
├── entrypoints/
│   └── content.ts
│
├── src/
│   └── lib/
│       └── detection.ts
│
├── wxt.config.ts
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `entrypoints/content.ts` | Inicializa o content script, monta a interface e coordena detecção e preenchimento demonstrativo |
| `src/lib/detection.ts` | Define os tipos dos campos, identifica elementos elegíveis, extrai rótulos e classifica campos |
| `wxt.config.ts` | Configura o WXT e os metadados do Manifest V3 |
| `package.json` | Dependências e scripts de desenvolvimento |
| `tsconfig.json` | Configurações de compilação e verificação do TypeScript |

---

## 5. Requisitos de desenvolvimento

- Node.js em versão LTS.
- npm.
- Google Chrome ou navegador baseado em Chromium.
- Editor de código com suporte a TypeScript (recomendado: Visual Studio Code).

Verifique as instalações:

```bash
node --version
npm --version
```

---

## 6. Instalação e execução

### 6.1 Instalar dependências

Na raiz do projeto:

```bash
npm install
```

### 6.2 Executar em desenvolvimento

```bash
npm run dev:chrome
```

O WXT inicia o ambiente de desenvolvimento para Chrome com a extensão carregada.

Também existe o comando:

```bash
npm run dev
```

### 6.3 Verificar os tipos

```bash
npm run typecheck
```

### 6.4 Gerar build

```bash
npm run build
```

A saída de produção é gerada em:

```text
.output/chrome-mv3/
```

### 6.5 Carregar a build manualmente

1. Execute `npm run build`.
2. Abra `chrome://extensions` no navegador.
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione a pasta `.output/chrome-mv3`.

---

## 7. Como funciona a detecção

A detecção inicial é executada quando o usuário abre o painel VagaLumi. O módulo consulta o DOM da página e procura os seguintes elementos:

```css
input, textarea, select
```

### 7.1 Campos considerados

- `input` de texto e outros tipos de entrada não excluídos.
- `textarea`.
- `select`.

### 7.2 Campos ignorados

A implementação atual ignora:

- Campos desabilitados (`disabled`).
- Campos somente leitura (`readonly`).
- Campos `hidden`.
- Campos dentro de contêineres ocultos.
- Elementos com `aria-hidden="true"`.
- Inputs dos tipos `password`, `file`, `submit`, `button`, `reset`, `image`, `checkbox` e `radio`.
- Elementos com `display: none` ou `visibility: hidden`.

Essa filtragem é uma decisão inicial para o MVP. Alguns formulários legítimos podem utilizar controles excluídos ou técnicas de visibilidade diferentes; esses casos deverão ser avaliados em testes reais.

### 7.3 Extração do rótulo

A função de detecção tenta obter o nome do campo nesta ordem:

1. `<label>` associado ao elemento.
2. Atributo `aria-label`.
3. Texto dos elementos indicados por `aria-labelledby`.
4. Atributo `placeholder`.
5. Texto do elemento pai, como alternativa.

O resultado é utilizado para apresentar o campo e auxiliar sua classificação.

### 7.4 Classificação

A classificação combina atributos como:

- `type`;
- `name`;
- `id`;
- `autocomplete`;
- `placeholder`;
- `aria-label`;
- rótulo associado.

Os tipos internos definidos no MVP são:

```typescript
export type FieldType =
  | "FULL_NAME"
  | "EMAIL"
  | "PHONE"
  | "LINKEDIN"
  | "GITHUB"
  | "PORTFOLIO"
  | "SUMMARY"
  | "EXPERIENCE"
  | "SKILLS"
  | "EDUCATION"
  | "UNKNOWN";
```

A classificação utiliza regras heurísticas baseadas em expressões regulares. Por exemplo, um campo com `type="email"` é classificado como `EMAIL`; um campo cujo identificador contenha `linkedin` é classificado como `LINKEDIN`.

`UNKNOWN` significa que o algoritmo não encontrou evidência suficiente para atribuir uma categoria. Esses campos não são selecionáveis para o preenchimento demonstrativo atual.

**Importante:** classificação heurística não equivale a compreensão semântica. Um campo pode ser classificado incorretamente, especialmente quando o site utiliza rótulos genéricos ou idiomas diferentes.

---

## 8. Como funciona o preenchimento demonstrativo

O painel apresenta os campos detectados e permite selecionar os que serão preenchidos.

O protótipo utiliza o perfil fictício mantido em `src/mocks/test-profile.ts`:

| Categoria | Valor demonstrativo |
|---|---|
| `FULL_NAME` | Marina Costa Almeida |
| `EMAIL` | marina.almeida.teste@example.com |
| `PHONE` | +55 51 99999-1234 |
| `LINKEDIN` | https://www.linkedin.com/in/marina-almeida-teste |
| `GITHUB` | https://github.com/marina-almeida-teste |
| `PORTFOLIO` | https://marina-almeida.example.com |
| Outras categorias | Formação, experiência, habilidades, preferências e respostas abertas fictícias |

Para inputs e textareas, o código utiliza o setter nativo da propriedade `value` e dispara eventos `input` e `change`. Isso melhora a compatibilidade com aplicações que monitoram alterações nesses campos.

O preenchimento de `select` procura uma opção cujo valor ou texto corresponda ao dado fictício, ignorando diferenças entre maiúsculas e acentos.

O botão de preenchimento **não envia o formulário**.

---

## 9. Como testar

### 9.1 Formulário local de teste

Use `test-candidatura.html`, que contém os dados pessoais, formação, experiência e perguntas abertas do perfil fictício. A página não envia o formulário; use `npx serve .` na raiz do projeto para abri-la via HTTP.

Para verificar a classificação de campos desconhecidos, deixe a página aberta, abra o painel e clique em **Adicionar pergunta dinâmica**. O campo deve aparecer como `UNKNOWN` após a atualização automática.

O exemplo abaixo mostra a estrutura básica coberta pelo detector:

Crie um arquivo `test-form.html`:

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Teste de formulário — VagaLumi</title>
</head>
<body>
  <main>
    <h1>Formulário de candidatura</h1>

    <form>
      <label>
        Nome completo
        <input name="full_name" type="text">
      </label>

      <label>
        E-mail
        <input name="email" type="email">
      </label>

      <label>
        Telefone
        <input name="phone" type="tel">
      </label>

      <label>
        LinkedIn
        <input name="linkedin_url" type="url">
      </label>

      <label>
        GitHub
        <input name="github_url" type="url">
      </label>

      <label>
        Resumo profissional
        <textarea name="summary"></textarea>
      </label>

      <label>
        Senha (não deve ser detectada)
        <input name="password" type="password">
      </label>

      <button type="submit">Enviar candidatura</button>
    </form>
  </main>
</body>
</html>
```

### 9.2 Servir a página localmente

Uma opção é utilizar o pacote `serve`:

```bash
npx serve .
```

Abra no navegador o endereço local apresentado no terminal.

### 9.3 Executar o teste

1. Inicie a extensão com `npm run dev:chrome`.
2. Abra a página de teste.
3. Clique no botão flutuante **VagaLumi**.
4. Confira a lista de campos identificados.
5. Selecione os campos que deseja testar.
6. Clique em **Preencher perfil fictício**.
7. Verifique os valores inseridos.
8. Confirme que o formulário não foi enviado.

---

## 10. Segurança e privacidade

A extensão lida com páginas que podem conter dados pessoais e profissionais. As próximas versões devem observar os seguintes princípios:

- Solicitar somente as permissões necessárias.
- Não enviar dados da página para servidores sem ação e informação claras ao usuário.
- Não armazenar tokens ou segredos de provedores de IA no código da extensão.
- Utilizar autenticação segura na comunicação com o backend.
- Transmitir apenas os dados necessários para gerar uma sugestão.
- Permitir revisão antes de preencher informações geradas.
- Nunca enviar candidaturas automaticamente.
- Evitar coletar valores de campos não relacionados à candidatura.
- Respeitar as políticas de privacidade e os requisitos aplicáveis da LGPD.

### Permissões atuais

O protótipo não declara permissões adicionais no Manifest além das necessárias para o content script configurado pelo WXT. O content script está configurado para páginas HTTP e HTTPS.

Antes de uma publicação, a estratégia de permissões e domínios deve ser revisada. A configuração ampla utilizada no protótipo não deve ser interpretada como recomendação automática para a versão pública.

---

## 11. Limitações conhecidas

1. **Classificação heurística:** pode errar quando os campos têm nomes genéricos, abreviações ou rótulos em idiomas não contemplados.
2. **Formulários dinâmicos:** a lista é atualizada por `MutationObserver` com debounce; campos dentro de Shadow Roots de terceiros ainda podem não ser detectados.
3. **Componentes personalizados:** widgets construídos com elementos não nativos podem não ser detectados.
4. **Iframes:** conteúdo de frames pode exigir configuração e tratamento específicos, respeitando as restrições de origem e permissões do navegador.
5. **Shadow DOM de terceiros:** campos dentro de Shadow Roots de outros componentes podem não ser alcançados pela consulta atual.
6. **Frameworks frontend:** disparar `input` e `change` cobre casos comuns, mas não garante compatibilidade com todas as implementações de React, Angular, Vue ou componentes proprietários.
7. **Campos de seleção:** o preenchimento depende da existência de uma opção compatível.
8. **Acessibilidade e layout:** a interface atual é um protótipo e precisa de testes de teclado, leitores de tela, responsividade e contraste.

---

## 12. Roadmap técnico

| Ordem | Tarefa | Resultado esperado |
|---:|---|---|
| 1 | Testar em diferentes formulários | Identificar falhas de detecção |
| 2 | Criar testes unitários para classificação | Regras de classificação verificáveis |
| 3 | Implementar `MutationObserver` com debounce | Concluído: atualizar a lista após mudanças nos campos |
| 4 | Melhorar associação de labels | Aumentar precisão dos rótulos |
| 5 | Adicionar suporte a `contenteditable` e controles customizados | Ampliar compatibilidade |
| 6 | Criar fluxo de autenticação | Identificar o usuário do VagaLumi |
| 7 | Consultar perfil via API Spring Boot | Usar dados reais do perfil |
| 8 | Criar interface de revisão por campo | Permitir editar e confirmar sugestões |
| 9 | Integrar geração de respostas por IA | Responder perguntas abertas com contexto |
| 10 | Implementar telemetria mínima e tratamento de erros | Melhorar diagnóstico sem coletar dados desnecessários |
| 11 | Testar em sites de candidatura selecionados | Validar compatibilidade prática |
| 12 | Revisar permissões e preparar publicação | Preparar distribuição |

### Critérios sugeridos para considerar o MVP validado

- A extensão carrega em um navegador Chromium compatível.
- O botão e o painel aparecem sem quebrar o layout da página de teste.
- Os campos HTML previstos são detectados.
- Campos excluídos, como senha, não aparecem na lista.
- Os tipos reconhecidos são apresentados corretamente nos cenários de teste.
- O usuário consegue selecionar campos e preencher os valores demonstrativos.
- O formulário não é enviado automaticamente.
- A extensão não realiza chamadas de rede no fluxo demonstrativo.

---

## 13. Decisões arquiteturais

| Decisão | Justificativa |
|---|---|
| WXT | Simplifica a configuração e o desenvolvimento de extensões |
| TypeScript | Compartilha linguagem e tipos com o frontend Next.js |
| Manifest V3 | Modelo atual de extensões Chromium |
| Interface *in-page* | Mantém o assistente próximo do formulário |
| Shadow DOM | Reduz conflitos de estilos com a página |
| Detecção heurística inicial | Permite validar o fluxo antes de integrar IA |
| Backend como intermediário | Centraliza autenticação, regras de negócio e integração com IA |
| Confirmação humana | Evita preenchimento e envio sem revisão |

---

## 14. Referências técnicas

- [WXT — documentação oficial](https://wxt.dev/)
- [Chrome Extensions — documentação](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3)
- [Content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)
- [Shadow DOM — MDN](https://developer.mozilla.org/docs/Web/API/Web_components/Using_shadow_DOM)
- [MutationObserver — MDN](https://developer.mozilla.org/docs/Web/API/MutationObserver)
- [TypeScript — documentação](https://www.typescriptlang.org/docs/)

---

## 15. Resumo

O MVP estabelece a base da extensão VagaLumi: uma interface integrada à página, detecção de campos HTML e preenchimento demonstrativo.

A próxima evolução deve priorizar confiabilidade da detecção e testes em formulários reais. Depois disso, a extensão poderá ser conectada ao backend Spring Boot para consultar o perfil profissional e oferecer sugestões contextualizadas, sempre com revisão e confirmação do usuário.
