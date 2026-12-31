// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../api/contact";

const valid = { name: "Jane Doe", email: "jane@example.com", subject: "Frontend role", message: "I would like to connect." };

const post = (body: unknown, headers: Record<string, string> = {}) =>
  POST(new Request("https://portfolio.test/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", host: "portfolio.test", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }));

const provider = vi.fn<typeof fetch>();

beforeEach(() => {
  provider.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", provider);
  vi.stubEnv("RESEND_API_KEY", "test_key");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("POST /api/contact", () => {
  it("emails the fixed recipient with the sender's details", async () => {
    const response = await post({ ...valid, subject: "Role\r\nBcc: other@example.com", to: "other@example.com" });

    expect(response.status).toBe(200);
    const [url, init] = provider.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init?.headers).toMatchObject({ Authorization: "Bearer test_key" });
    const sent = JSON.parse(String(init?.body));
    expect(sent.to).toEqual(["manurwr15@gmail.com"]);
    expect(sent.reply_to).toBe("jane@example.com");
    expect(sent.subject).toBe("Portfolio: Role Bcc: other@example.com");
    for (const part of [valid.name, valid.email, valid.message]) expect(sent.text).toContain(part);
  });

  it.each([
    ["an invalid email address", { ...valid, email: "nope" }],
    ["a missing field", { name: "Jane" }],
    ["a body that is not JSON", "not json"],
    ["an oversized body", { ...valid, extra: "a".repeat(10_001) }],
  ])("rejects %s", async (_case, body) => {
    expect((await post(body)).status).toBe(400);
    expect(provider).not.toHaveBeenCalled();
  });

  it("rejects requests from another site or without JSON", async () => {
    expect((await post(valid, { origin: "https://elsewhere.test" })).status).toBe(403);
    expect((await post(valid, { "Content-Type": "text/plain" })).status).toBe(415);
    expect(provider).not.toHaveBeenCalled();
  });

  it("reports missing configuration", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(valid)).status).toBe(503);
    expect(provider).not.toHaveBeenCalled();
  });

  it.each([400, 401, 403, 429, 500])("reports failure when Resend answers %i", async (status) => {
    provider.mockResolvedValue(new Response('{"message":"provider detail"}', { status }));
    const response = await post(valid);

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: "The email provider rejected the message" });
  });

  it("reports a network failure as an error", async () => {
    provider.mockRejectedValue(new TypeError("fetch failed"));
    expect((await post(valid)).status).toBe(502);
  });

  it("does not report success when the provider fails or times out", async () => {
    provider.mockResolvedValueOnce(new Response("{}", { status: 403 }));
    expect((await post(valid)).status).toBe(502);
    provider.mockRejectedValueOnce(new DOMException("slow", "TimeoutError"));
    expect((await post(valid)).status).toBe(504);
  });
});
