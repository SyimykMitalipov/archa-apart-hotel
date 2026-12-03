import assert from "node:assert/strict";

// Run against a local production build; no remote probing or load testing.
const base = new URL(process.env.SECURITY_BASE_URL || "http://127.0.0.1:3114");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Use a local test server");
let checks = 0;
async function request(path, options = {}) {
  return fetch(new URL(path, base), { signal: AbortSignal.timeout(15000), ...options });
}

for (const path of ["/", "/rooms/family", "/blog/kak-vybrat-nomer", "/links", "/llms.txt"]) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.equal(response.headers.get("x-frame-options"), "DENY", path);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
  const csp = response.headers.get("content-security-policy") || "";
  for (const directive of ["frame-ancestors 'none'", "object-src 'none'", "form-action 'self'", "base-uri 'self'"]) {
    assert.ok(csp.includes(directive), `${path}: ${directive}`);
  }
  assert.ok(!csp.includes("unsafe-eval"), `${path}: production eval must be disabled`);
  assert.ok(!response.headers.has("x-powered-by"));
  checks++;
}

for (const path of ["/.env", "/.git/config", "/package.json", "/next.config.ts", "/rooms/not-a-room", "/blog/not-a-post"]) {
  const response = await request(path);
  assert.equal(response.status, 404, `${path} must not expose project files or unknown content`);
  checks++;
}

const image = (url, width = 640, quality = 75) => `/_next/image?${new URLSearchParams({ url, w: String(width), q: String(quality) })}`;
const valid = await request(image("/images/hero.webp"));
assert.equal(valid.status, 200);
assert.match(valid.headers.get("content-type") || "", /^image\//);
checks++;
for (const path of [image("https://example.com/photo.webp"), image("/icon.svg"), image("/"), image("/images/hero.webp?unexpected=1"), image("/images/hero.webp", 9999), image("/images/hero.webp", 640, 100)]) {
  const response = await request(path);
  assert.equal(response.status, 400, `Optimizer must reject: ${path}`);
  checks++;
}

const post = await request("/", { method: "POST", body: "security-check" });
assert.ok([400, 404, 405].includes(post.status), "Homepage must not accept booking mutations");
checks++;
console.log(`Passed ${checks} local security integration checks.`);
