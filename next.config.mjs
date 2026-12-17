/** @type {import('next').NextConfig} */
// Cloudflare Workers 정적 파일로 내보낸다(out/). AI 생성 API 는 worker/generate.ts.
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
