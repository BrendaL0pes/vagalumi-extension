# VagaLumi — extensão Chromium (MVP)

Protótipo de extensão Manifest V3 com WXT e TypeScript. A interface aparece na página em um botão flutuante isolado por Shadow DOM.

## O que já faz

- Injeta a interface VagaLumi em páginas HTTP/HTTPS.
- Detecta `input`, `textarea` e `select` visíveis e editáveis.
- Ignora campos sensíveis e controles que não recebem texto, como senhas, arquivos e botões.
- Classifica campos por atributos, rótulos e perguntas comuns de candidatura.
- Atualiza a lista automaticamente quando o formulário muda e preserva seleções existentes.
- Preenche os campos selecionados com o perfil fictício Marina Costa Almeida.
- Não envia formulários nem faz requisições de rede.

## Requisitos

- Node.js LTS
- npm
- Google Chrome ou navegador Chromium compatível

## Executar localmente

```bash
npm install
npm run dev:chrome
```

Para verificar tipos e gerar a build:

```bash
npm run typecheck
npm run build
```

A build fica em `.output/chrome-mv3`. Para carregar manualmente: abra `chrome://extensions`, ative **Modo do desenvolvedor**, escolha **Carregar sem compactação** e selecione essa pasta.

## Testar o preenchimento

A página [test-candidatura.html](./test-candidatura.html) simula uma candidatura completa, incluindo perguntas abertas e campo dinâmico. O perfil de teste está em `src/mocks/test-profile.ts`.

Sirva o projeto pela raiz com `npx serve .`, abra o endereço HTTP mostrado no terminal e clique em **Preencher perfil fictício** no painel da extensão. O formulário não envia dados. Para verificar a detecção dinâmica, abra o painel e clique em **Adicionar pergunta dinâmica** na página.

Mais detalhes técnicos estão em [docs/engenharia-de-software](./docs/engenharia-de-software/README.md) e na [documentação da extensão](./docs/engenharia-de-software/vagalumi-extension-documentacao.md).

## Próximas etapas

1. Adicionar testes unitários para classificação e detecção.
2. Melhorar a extração de rótulos e oferecer suporte a `contenteditable` e controles customizados.
3. Criar uma API autenticada no Spring Boot para recuperar o perfil do usuário.
4. Substituir o mock por dados fornecidos pela API.
5. Adicionar uma etapa de revisão por campo e confirmação explícita.

## Limitações conhecidas

- A classificação é heurística; campos ambíguos podem ficar como `UNKNOWN`.
- Componentes customizados e campos dentro de Shadow Roots de terceiros podem não ser detectados.
- A atualização automática observa alterações no DOM com debounce.
- `matches` cobre HTTP/HTTPS para o protótipo; antes de publicar, restrinja os domínios e permissões.
- O preenchimento em campos controlados por frameworks pode variar entre sites.
