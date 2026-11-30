# Contabilize Farma

`npm run dev` inicia a prévia de edição. `npm run build` gera em `dist/` um HTML com conteúdo e metadados próprios para cada página.

Para publicar, defina `SITE_URL` com o domínio oficial, incluindo `https://`. Na Vercel, o build usa `VERCEL_PROJECT_PRODUCTION_URL` quando `SITE_URL` estiver vazio. O domínio determina as URLs canônicas, os dados estruturados e o `sitemap.xml`. Após a publicação, o sitemap pode ser enviado pelo Google Search Console.

`npm run preview` serve o resultado do build. Em outro provedor estático, configure URLs sem a extensão `.html` para servir os arquivos correspondentes. Use `404.html` com status HTTP 404 para endereços inexistentes.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
