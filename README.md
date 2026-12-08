# botafogo-site

Site do Botafogo com Next.js e Motion.

## Rotas

- `/`: abertura, galeria, história e títulos (Server, estática)
- `/titulos/[slug]`: uma página por título (SSG com `generateStaticParams`)
- `/idolos`: lista de ídolos montada a cada acesso (SSR)
- `/votacao`: votação salva no navegador (Client, CSR)

## Como rodar

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.
