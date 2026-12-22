# Portfolio — Vinicius Meier Trevisan

Portfólio pessoal construído com Next.js 16 (App Router), TypeScript, Tailwind CSS v4, three.js e next-intl.

![Next JS](https://img.shields.io/badge/Next-16-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

## Estrutura

- **Stack** (`src/components/Stack.tsx`): o hero e as cinco camadas (interface, agentes, serviços, dados, cloud). O scroll move a câmera para dentro de cada camada.
- **Cena 3D** (`src/components/world.ts`): three.js, carregado depois da página. Tudo na tela depende só da posição do scroll. Sem WebGL ou com `prefers-reduced-motion`, as camadas viram seções normais com as imagens de `public/film`. Mudou a cena? Gere essas imagens de novo.
- **Experiência** (`src/components/Experience.tsx`): WOW Lavacar, Vivo, Graviq e formação.
- **Projetos** e **Contato** (`src/app/[locale]/page.tsx`).

Todo o texto fica em `messages/pt.json` e `messages/en.json`. Links e caminho do CV por idioma em `src/site.ts`.

## Rodando

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm start
```

## Deploy

Deploy na Vercel a partir da branch `main`. `src/app/robots.ts` e `src/app/sitemap.ts` são gerados no build; a URL canônica fica em `metadataBase` no layout do locale.

## Acessibilidade e performance

- Contraste mínimo AA em todo o texto, foco visível, navegação por teclado e `prefers-reduced-motion` respeitado.

## Contato

- LinkedIn: [Vinicius Meier Trevisan](https://www.linkedin.com/in/vinicius-meier-trevisan-741b66329/)
- Email: vinimtrevisan@gmail.com
- GitHub: [@ViniMTrevisan](https://github.com/ViniMTrevisan)

## Licença

MIT — veja [LICENSE](LICENSE).
