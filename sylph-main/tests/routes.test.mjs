// Serves the production build and checks every public route. Run `npm run
// build` (or `npx next build`) first; this test does not build.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test, { after, before } from "node:test";

const port = Number(process.env.CHECK_PORT ?? 3187);
const base = `http://127.0.0.1:${port}`;
const sections = ["writing", "projects", "research"];

const slugs = (section) =>
  fs
    .readdirSync(path.join(process.cwd(), "app", "(posts)", section, "posts"))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.basename(file, ".mdx"));

let server;

before(async () => {
  assert.ok(fs.existsSync(path.join(process.cwd(), ".next", "BUILD_ID")), "no production build found; run `npm run build` before this test");

  server = spawn(process.execPath, [path.join("node_modules", "next", "dist", "bin", "next"), "start", "-p", String(port), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NEXT_PUBLIC_SITE_URL: base },
  });

  let log = "";
  server.stdout.on("data", (chunk) => {
    log += chunk;
  });
  server.stderr.on("data", (chunk) => {
    log += chunk;
  });

  const deadline = Date.now() + 60_000;
  for (;;) {
    if (server.exitCode !== null) throw new Error(`next start exited with ${server.exitCode}. Is port ${port} already in use?\n${log}`);
    try {
      await fetch(base, { signal: AbortSignal.timeout(2000) });
      return;
    } catch {
      if (Date.now() > deadline) throw new Error(`next start did not answer on ${base} within 60s\n${log}`);
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
}, 90_000);

after(() => server?.kill());

test("static pages render", async () => {
  for (const route of ["/", "/about", ...sections.map((section) => `/${section}`)]) {
    const response = await fetch(base + route);
    assert.equal(response.status, 200, `GET ${route} returned ${response.status}, expected 200`);
    const html = await response.text();
    assert.ok(html.includes("</html>"), `GET ${route} returned a truncated document`);
  }
});

test("every section page links to each of its posts", async () => {
  for (const section of sections) {
    const html = await (await fetch(`${base}/${section}`)).text();
    for (const slug of slugs(section)) {
      assert.ok(html.includes(`/${section}/${slug}`), `/${section} does not link to /${section}/${slug}; check lib/mdx getPosts and the post's frontmatter`);
    }
  }
});

test("every post page renders its own title", async () => {
  for (const section of sections) {
    for (const slug of slugs(section)) {
      const route = `/${section}/${slug}`;
      const response = await fetch(base + route);
      assert.equal(response.status, 200, `GET ${route} returned ${response.status}, expected 200`);
      const html = await response.text();
      assert.ok(/<title>[^<]+<\/title>/.test(html), `GET ${route} rendered no <title>; generateMetadata did not resolve the post`);
    }
  }
});

test("an unknown post is a 404", async () => {
  for (const section of sections) {
    const response = await fetch(`${base}/${section}/not-a-real-post`);
    assert.equal(response.status, 404, `GET /${section}/not-a-real-post returned ${response.status}, expected 404`);
  }
});

test("the OG image route returns a PNG", async () => {
  const response = await fetch(`${base}/api/og?title=Check`);
  assert.equal(response.status, 200, `GET /api/og returned ${response.status}, expected 200`);
  assert.match(response.headers.get("content-type") ?? "", /^image\//, "GET /api/og did not return an image; check app/api/og/route.tsx");
  const bytes = new Uint8Array(await response.arrayBuffer());
  assert.deepEqual([...bytes.slice(0, 4)], [0x89, 0x50, 0x4e, 0x47], "GET /api/og did not return PNG bytes");
});

test("the OG image route is cacheable", async () => {
  const response = await fetch(`${base}/api/og?title=Check`);
  const header = response.headers.get("cache-control") ?? "";
  assert.match(header, /s-maxage=\d+/, `GET /api/og sent cache-control ${JSON.stringify(header)}; without s-maxage every link unfurl wakes the function`);
});
