// Packages the prerendered build into static-site/ for upload to a cPanel document root.
// Media stored on Lovable's CDN (/__l5e/assets-v1/...) is downloaded into the same
// paths so the files resolve on any static host.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ORIGINS = [process.env.ASSET_ORIGIN, "http://localhost:8080", "https://residential-waterenergy.lovable.app"].filter(Boolean);
async function download(u) {
  for (const o of ORIGINS) {
    try {
      const r = await fetch(o + u);
      if (r.ok) return Buffer.from(await r.arrayBuffer());
    } catch {}
  }
  throw new Error(`Could not download ${u} from ${ORIGINS.join(", ")}`);
}
const candidates = ["dist/client", ".output/public", "dist"];
const src = candidates.find((d) => existsSync(join(d, "index.html")));
if (!src) throw new Error("No prerendered index.html found; run `bun run build` first.");

const out = "static-site";
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const urls = new Set();
for (const f of walk(out)) {
  if (!/\.(html|js|css)$/.test(f)) continue;
  for (const m of readFileSync(f, "utf8").matchAll(/\/__l5e\/assets-v1\/[A-Za-z0-9\-]+\/[A-Za-z0-9._\-]+/g)) urls.add(m[0]);
}
for (const u of urls) {
  const dest = join(out, u);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, await download(u));
  console.log("asset", u);
}

// Old /residential links forward to the page at /.
mkdirSync(join(out, "residential"), { recursive: true });
writeFileSync(join(out, "residential/index.html"), `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/"><link rel="canonical" href="/"><script>location.replace("/")</script><a href="/">Continue</a>`);

// Apache: serve index.html for folders, fall back to / for unknown paths, cache hashed assets.
writeFileSync(join(out, ".htaccess"), `DirectoryIndex index.html
Options -Indexes
ErrorDocument 404 /index.html
RedirectMatch 301 ^/residential/?$ /
AddType video/mp4 .mp4
AddType application/pdf .pdf
<IfModule mod_headers.c>
  <FilesMatch "\\.(js|css|woff2?|png|jpe?g|webp|mp4)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
`);
console.log(`Static site ready in ${out}/ (${urls.size} CDN assets bundled)`);
