import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DeliveryUnconfirmedError } from "./DeliveryUnconfirmedError";
import { SEND_TIMEOUT_MS, sendContactMessage } from "./sendContactMessage";

const values = { name: "Jane Doe", email: "jane@example.com", subject: "Frontend role", message: "I would like to connect." };
const request = vi.fn<typeof fetch>();
const respond = (status: number) => request.mockResolvedValue(new Response("{}", { status }));

beforeEach(() => {
  request.mockReset();
  vi.stubGlobal("fetch", request);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("sendContactMessage", () => {
  it("posts the message to the contact API", async () => {
    respond(200);
    await expect(sendContactMessage(values)).resolves.toBeUndefined();

    const [url, init] = request.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual(values);
  });

  it.each([400, 401, 403, 415, 429, 500, 502, 503])("fails on status %i", async (status) => {
    respond(status);
    await expect(sendContactMessage(values)).rejects.toThrow(`status ${status}`);
  });

  it("fails when the network is unreachable", async () => {
    request.mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(sendContactMessage(values)).rejects.toThrow("Failed to fetch");
  });

  it("is unconfirmed when the server times out waiting for the provider", async () => {
    respond(504);
    await expect(sendContactMessage(values)).rejects.toBeInstanceOf(DeliveryUnconfirmedError);
  });

  it("is unconfirmed when no response arrives in time", async () => {
    vi.useFakeTimers();
    request.mockImplementation((_url, init) => new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
    }));
    const result = expect(sendContactMessage(values)).rejects.toBeInstanceOf(DeliveryUnconfirmedError);
    await vi.advanceTimersByTimeAsync(SEND_TIMEOUT_MS);
    await result;
  });
});
