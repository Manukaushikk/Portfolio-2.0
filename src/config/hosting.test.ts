// @vitest-environment node
import { describe, expect, it } from "vitest";
import html from "../../index.html?raw";
import hosting from "../../vercel.json";

const matches = (source: string, path: string) => new RegExp(`^${source}$`).test(path);
const headersFor = (path: string) => Object.fromEntries(
  hosting.headers.filter(({ source }) => matches(source, path)).flatMap(({ headers }) => headers.map(({ key, value }) => [key, value])),
);
const sha256 = async (text: string) => {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
};
const opensPage = (path: string) => hosting.rewrites.some(({ source }) => matches(source, path));

describe("hosting rules", () => {
  it("opens the app for every page address, but never in place of a missing file", () => {
    for (const path of ["/", "/about", "/projects/", "/not-a-page"]) expect(opensPage(path), path).toBe(true);
    for (const path of ["/assets/StructureCanvas-old.js", "/pdfs/missing.pdf"]) expect(opensPage(path), path).toBe(false);
  });

  it("lets browsers keep hashed files, and nothing else", () => {
    expect(headersFor("/assets/index-abc.js")["Cache-Control"]).toContain("immutable");
    expect(headersFor("/about")["Cache-Control"]).toBeUndefined();
  });

  it("allows the inline theme script and no other inline script", async () => {
    const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => code);
    const scriptRule = headersFor("/about")["Content-Security-Policy"]?.split("; ").find((rule) => rule.startsWith("script-src"));
    const hashes = await Promise.all(inlineScripts.map(async (code) => `'sha256-${await sha256(code)}'`));
    // If this fails after a change to the script in index.html, copy the new hash into vercel.json.
    expect(scriptRule).toBe(["script-src 'self'", ...hashes].join(" "));
  });

  it("names the resume file without blocking the browser's PDF viewer", () => {
    const headers = headersFor("/pdfs/Manu_CV.pdf");
    expect(headers["Content-Disposition"]).toContain("Manu_Kaushik_CV.pdf");
    expect(headers["Content-Security-Policy"]).toBeUndefined();
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
  });
});
