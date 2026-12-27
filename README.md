# CASD - Curso Alberto Santos Dumont

Nova versão do site [cursosantosdumont.org.br](https://cursosantosdumont.org.br), em Next.js (App Router), TypeScript e Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Estrutura

- `src/app`: rotas, com os mesmos endereços do site antigo (com barra final)
- `src/components`: componentes comuns (cabeçalho, rodapé, botões, títulos etc.)
- `src/data`: textos, menu e contatos
- `src/assets`: imagens; `src/app/globals.css`: cores, fontes e utilitários

| Página | Rota |
| --- | --- |
| Início | `/` |
| Nossa história | `/nossa-historia/` |
| Contato | `/fale-conosco/` |

Ao migrar uma nova página, crie a pasta em `src/app` e remova a rota de `rotasPendentes` em `src/data/navigation.ts`.
