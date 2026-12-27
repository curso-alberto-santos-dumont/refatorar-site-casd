# CASD - site em Next.js

Nova versão do site da ONG Curso Alberto Santos Dumont, hoje em WordPress em https://cursosantosdumont.org.br. As páginas estão sendo migradas aos poucos: o site antigo é a referência de conteúdo, rotas e aparência.

Stack: Next.js (App Router, Cache Components), React, TypeScript e Tailwind CSS 4. Gerenciador de pacotes: npm.

## Comandos

- `npm run dev`: desenvolvimento em http://localhost:3000
- `npm run lint` e `npm run build`: rode os dois antes de concluir uma mudança. O build também checa os tipos. Não há testes automatizados.

## Skill

Ao escrever, revisar ou refatorar React/Next.js, use a skill `vercel-react-best-practices`, em `.claude/skills/vercel-react-best-practices/SKILL.md`. Os arquivos dela são cópia da versão da Vercel: não edite. Se ela divergir da documentação do Next instalado, siga a documentação.

## Onde fica cada coisa

- `src/app`: rotas e `globals.css` (cores, fontes e utilitários do tema)
- `src/components`: componentes comuns
- `src/data`: textos longos, listas, menu e contatos
- `src/assets`: imagens, importadas de forma estática

## Convenções

- Todo o código em inglês: arquivos, pastas, componentes, funções, tipos, props, variáveis, campos de dados, classes e cores do tema, ids e comentários.
- Arquivos e pastas em kebab-case (ex.: `page-header.tsx`).
- Exceções: pastas de rota em `src/app`, que seguem os endereços do site antigo, e nomes próprios.
- Em português: textos exibidos no site (inclusive `alt`, `aria-label` e `metadata`), este `AGENTS.md`, o `README.md` e qualquer skill ou configuração de agente criada para o projeto. Skills de terceiros ficam no idioma original.
- Componentes são de servidor por padrão. Use `"use client"` só na parte interativa e passe o conteúdo pronto como `children` ou prop (veja `carousel.tsx` e `youtube-video.tsx`).
- Importe direto do arquivo do componente; não crie `index.ts` que reexporta.
- Links: `SiteLink`, ou `ButtonLink` quando parecer botão. Eles tratam endereços externos e rotas pendentes.
- Reaproveite `Heading`, `PageHeader`, `SocialLinksBanner`, `site-container` e as cores do tema (`brand-yellow`, `brand-blue`, `brand-blue-dark`, `brand-cyan`, `brand-gray`, `body`) em vez de valores soltos.
- Telefone, e-mail, endereço e horários vêm sempre de `src/data/contact.ts`.
- Imagens com `next/image` e `sizes`. Reduza fotos grandes antes de adicionar (até 2048 px em banners, 1200 px nas demais).
- Acessibilidade: `alt` em português (vazio se decorativa), navegação por teclado e respeito a `prefers-reduced-motion`.

## Migrar uma página

1. Mantenha a rota do site antigo, com barra final (ex.: `/nosso-time/` em `src/app/nosso-time/page.tsx`).
2. Copie os textos do site antigo sem inventar conteúdo. Corrija só erros evidentes de digitação e avise sobre dados que pareçam desatualizados.
3. Exporte `metadata` com `title`, `description` e `alternates.canonical`.
4. Remova a rota de `pendingRoutes` em `src/data/navigation.ts` e inclua a página na tabela do `README.md`.
5. Confira no navegador em desktop e celular.

## Decisões já tomadas

- O formulário de contato abre o programa de e-mail da pessoa (`mailto:`). Não troque por envio pelo site sem pedido.
- A busca do cabeçalho antigo ficou de fora por enquanto.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
