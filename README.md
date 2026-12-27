# Publicações por assinatura

**Next.js · TypeScript · NextAuth · Stripe**

Estudo do Ignite que combina prévias de artigos, conteúdo do Prismic e controle de assinatura. As rotas de API tratam autenticação, assinatura e eventos de pagamento.

## Por onde começar

- [src/pages/posts/preview/[slug].tsx](./src/pages/posts/preview/[slug].tsx)
- [src/pages/api/subscribe.ts](./src/pages/api/subscribe.ts)
- [src/pages/api/webhooks.ts](./src/pages/api/webhooks.ts)
- [src/pages/api/_lib/manageSubscription.ts](./src/pages/api/_lib/manageSubscription.ts)

## Execução local

```bash
yarn install
yarn dev
```

## Como conferir

As integrações dependem de serviços externos, incluindo Fauna, Prismic e Stripe. Revise as versões e as variáveis lidas em `src/services` antes de executar. Use apenas credenciais de teste e eventos simulados para estudar o fluxo.
