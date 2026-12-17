This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 배포 (Cloudflare Workers)

proshot.adbles.com 은 Cloudflare Workers(워커 `proshot-adbles`, adbles.com Cloudflare 계정)에서 돈다. 2026-12-17 Vercel 에서 옮겼다.

1. `npm run build`  (next.config.mjs 의 `output: "export"` 로 `out/` 정적 파일 생성)
2. `npx wrangler deploy`  (`wrangler.jsonc`: 정적 파일 + `worker/index.ts`)
3. AI 생성 API(`/api/generate`)는 `worker/generate.ts`. 비밀값은 `npx wrangler secret put GEMINI_API_KEY` 로만 넣는다(로컬 시험은 `.dev.vars`, 저장소에 올리지 않음).
