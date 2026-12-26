export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // OAuth関連APIはここに追加します。Secret自体は絶対に返しません。
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "nekobox-oauth-test",
        secretConfigured: Boolean(env.NEKOBOX_CLIENT_SECRET)
      }, {
        headers: {
          "Cache-Control": "no-store"
        }
      });
    }

    // その他のパスは静的アセットへ渡します。
    return env.ASSETS.fetch(request);
  }
};
