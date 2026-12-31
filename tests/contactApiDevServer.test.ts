// @vitest-environment node
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { ViteDevServer } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contactApi } from "../vite.config";

let root = "";

/** Runs the plugin's setup the way Vite does on start and on every restart. */
const startServer = () => {
  const server = { config: { root }, middlewares: { use: () => {} } } as unknown as ViteDevServer;
  (contactApi("development").configureServer as (server: ViteDevServer) => void)(server);
};

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "contact-env-"));
  vi.stubEnv("RESEND_API_KEY", undefined);
  vi.stubEnv("CONTACT_FROM", undefined);
});

afterEach(async () => {
  vi.unstubAllEnvs();
  await rm(root, { recursive: true, force: true });
});

describe("contact API in the dev server", () => {
  it("picks up a key added to .env.local after the server started", async () => {
    startServer();
    expect(process.env.RESEND_API_KEY).toBeUndefined();

    await writeFile(path.join(root, ".env.local"), "RESEND_API_KEY=test_key\n");
    startServer();
    expect(process.env.RESEND_API_KEY).toBe("test_key");
  });
});
