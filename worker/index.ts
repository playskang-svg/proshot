// proshot.adbles.com Cloudflare Worker (정적 파일 + /api/generate)
import { handleGenerate, type Env } from "./generate";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/generate") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "POST only" }), { status: 405, headers: { "content-type": "application/json; charset=utf-8" } });
      }
      return handleGenerate(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
