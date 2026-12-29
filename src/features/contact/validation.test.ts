import { describe, expect, it } from "vitest";
import { validateContact, type ContactValues } from "./validation";

const validValues: ContactValues = {
  name: "Manu",
  email: "hello@example.com",
  subject: "Frontend role",
  message: "I would like to connect.",
};

describe("validateContact", () => {
  it("accepts a complete contact message", () => {
    expect(validateContact(validValues)).toEqual({});
  });

  it("requires every field and rejects an invalid email address", () => {
    expect(validateContact({ name: " ", email: "bad-address", subject: "", message: " " })).toEqual({
      name: "Enter your name",
      email: "Enter a valid email address",
      subject: "Enter a subject",
      message: "Enter a message",
    });
  });

  it("enforces the length limits", () => {
    expect(validateContact({ ...validValues, message: "Too short" }).message).toBe("Write at least 10 characters");
    expect(validateContact({ ...validValues, message: "a".repeat(2001) }).message).toBe("Keep the message under 2000 characters");
    expect(validateContact({ ...validValues, name: "a".repeat(81) }).name).toBe("Keep your name under 80 characters");
  });

  it("ignores surrounding whitespace when validating", () => {
    expect(validateContact({ ...validValues, email: " hello@example.com " })).toEqual({});
  });
});
