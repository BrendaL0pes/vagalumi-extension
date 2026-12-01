# Engenharia de software — VagaLumi

Esta pasta reúne a documentação técnica e os artefatos de referência da extensão.

- [Documentação da extensão](./vagalumi-extension-documentacao.md): arquitetura, escopo, operação, segurança e roadmap.
- `src/mocks/test-profile.ts`: perfil fictício carregado pelo preenchimento demonstrativo.
- `test-candidatura.html`: formulário local para exercitar o preenchimento, perguntas abertas e detecção dinâmica.

## Executar o cenário local

Na raiz do repositório, rode `npm run dev:chrome` ou `npm run build` e carregue `.output/chrome-mv3` em `chrome://extensions`. Sirva a página local usando `npx serve .` e abra o endereço indicado pelo comando. Clique no botão VagaLumi, confira os campos, deixe selecionados apenas os dados que deseja testar e use **Preencher perfil fictício**. O formulário é um mock local: nenhum dado é enviado e o envio da candidatura está desativado.

Para validar a detecção dinâmica, abra o painel e clique em **Adicionar pergunta dinâmica** na página. O novo campo deve aparecer após a atualização automática.
