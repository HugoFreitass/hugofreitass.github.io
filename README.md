# Portfólio — Hugo Freitas Silva

Portfólio pessoal desenvolvido com Next.js, React, TypeScript, Tailwind CSS e Framer Motion. O projeto usa exportação estática e está pronto para publicação no GitHub Pages.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Conteúdo configurável

- Links pessoais e dados gerais: `src/config/portfolio.config.ts`
- Projetos e links de repositórios/demos: `src/data/projects.ts`
- Tecnologias, estudos e jornada: `src/data/portfolio.ts`

Links ainda não fornecidos — LinkedIn, e-mail, currículo e repositórios específicos — ficam desabilitados na interface até serem preenchidos. Para o currículo, adicione o PDF em `public/` e configure o caminho como `` `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/curriculo.pdf` ``.

## GitHub Pages

1. Faça push para a branch `main`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **GitHub Actions**.
4. O workflow publica automaticamente o conteúdo estático da pasta `out`.

O `basePath` é obtido pelo próprio GitHub Pages durante o build. Assim, o projeto funciona em `https://hugofreitass.github.io/portfolio-2026/` e também pode ser recompilado para um domínio personalizado.

## Verificação

```bash
npm run lint
npm run typecheck
npm run build
```
