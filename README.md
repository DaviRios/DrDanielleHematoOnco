# Danielle Godoy — site institucional

Site institucional estático para **Danielle Godoy — Oncologia e Hematologia Veterinária**, criado com Astro, React, Tailwind CSS, TypeScript e Zod.

## Estrutura

- `/` — página inicial
- `/locais` — locais de atendimento
- `/contato` — canais de contato
- `/informacoes` — orientações para tutores
- `/feedbacks` — feedbacks autorizados
- `/imagens` — galeria institucional

O conteúdo é gerado estaticamente pelo Astro (`output: "static"`). O React é usado somente no componente interativo de feedbacks, mantendo o JavaScript enviado ao navegador pequeno.

## Onde preencher conteúdo

Todos os dados que ainda dependem de confirmação estão centralizados em:

`src/data/site.ts`

Nesse arquivo é possível preencher:

- telefone;
- WhatsApp;
- e-mail;
- Instagram;
- locais, endereços, horários e links de mapa;
- feedbacks autorizados;
- caminhos e legendas das imagens.

O telefone, o WhatsApp e o Instagram oficiais estão preenchidos. O e-mail permanece em branco até sua confirmação. O
Zod valida a estrutura desses dados durante a geração do site.

Para adicionar fotos, salve os arquivos em `public/images/` e informe no campo `src` um caminho como `/images/nome-da-foto.webp`.

## Comandos para a revisão

Os comandos abaixo ficaram preparados, mas não foram executados durante a primeira etapa de codificação:

```bash
pnpm install
pnpm dev
pnpm generate:assets
pnpm test
pnpm lint
pnpm format:check
pnpm quality
pnpm check
pnpm build
```

O Biome é responsável pelo lint e pela formatação. Para aplicar correções automáticas,
use `pnpm lint:fix` e `pnpm format`. Os testes unitários são executados com Vitest por meio de `pnpm test`.
O comando `pnpm quality`, usado no CI, verifica o lint, a formatação e a organização dos imports.

Para testar a navegação em Chromium, rode `pnpm exec playwright install --only-shell chromium`,
`pnpm build` e `pnpm test:e2e`. O Playwright inicia a prévia do build local durante os testes.

O `pnpm-lock.yaml` deve ser versionado para garantir instalações reproduzíveis no desenvolvimento e no CI.

## Imagens e compartilhamento social

A foto principal fica em `src/assets/dra-danielle-godoy.png` e é processada pelo Astro em AVIF e WebP responsivos durante o build.

O comando `pnpm generate:assets` gera, de forma reproduzível:

- a imagem Open Graph de 1200 × 630 px;
- o favicon PNG de 32 × 32 px;
- o ícone Apple Touch de 180 × 180 px.

O build executa essa geração automaticamente. Para que URLs canônicas e imagens sociais sejam absolutas em produção,
configure `SITE_URL` na Vercel com o domínio definitivo, conforme o exemplo em `.env.example`.

## Estado de carregamento

O componente `src/components/PageLoader.astro` exibe um indicador discreto quando o carregamento ultrapassa 180 ms.
O conteúdo permanece interativo enquanto o indicador está visível. Ele some assim que o carregamento termina ou
após cinco segundos e respeita `prefers-reduced-motion`.

## Animações

O projeto usa `@astroanimate/core` com uma linguagem de movimento discreta e consistente:

- `FadeInText` organiza a entrada de títulos, textos e ações conforme a rolagem;
- `ScaleIn` revela fotografias, cartões, passos e painéis visuais;
- `HighlightText` destaca somente a palavra “esperança” no conceito principal;
- `InfiniteMarquee` apresenta os feedbacks demonstrativos em movimento contínuo, com pausa no hover e no foco;
- a Home renderiza 31 animações do Astro Animate e as páginas internas reutilizam mais quatro animações no cabeçalho;
- todas as animações preservam o conteúdo no HTML, funcionam com SSG e respeitam `prefers-reduced-motion`.

O teste `tests/motion-count.test.ts` protege o requisito mínimo de 30 aplicações da biblioteca no projeto.

Os feedbacks em `src/data/site.ts` possuem `isMock: true` e são identificados no layout como exemplos visuais. Antes da
publicação definitiva, substitua-os por relatos autorizados e altere `isMock` para `false`.

Os locais de atendimento também são mantidos em `src/data/site.ts`. A página contempla Campinas, Hortolândia e Vinhedo,
incluindo Hospital Veterinário Seres, Barão Geraldo e Chácara Primavera. O horário exibido é o atendimento especializado
da Dra. Danielle: segunda a sábado, das 8h às 21h, mediante agendamento.

## CI/CD e Vercel

O workflow `.github/workflows/ci-cd.yml` executa Vitest, Biome, build e testes de navegação com Playwright em pull requests e
pushes para `main`. O job de deploy para a Vercel depende dessas validações.

Configure estes secrets no GitHub:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Também é possível conectar o repositório diretamente à Vercel; o arquivo `vercel.json` já informa o framework, comando de build e diretório `dist`.

## Observações editoriais

- Telefone, WhatsApp e Instagram estão publicados; o e-mail continua em branco.
- Locais sem endereço confirmado indicam que o dado será informado no agendamento.
- Os feedbacks atuais são mocks identificados como exemplos visuais e não devem ser apresentados como relatos reais.
- O conteúdo do site é informativo e não substitui avaliação veterinária.
- Fotos de pacientes e feedbacks devem ser publicados somente com autorização.
