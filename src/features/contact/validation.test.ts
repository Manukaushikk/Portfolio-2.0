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

  it("ignores surrounding whitespace when validating", () => {
    expect(validateContact({ ...validValues, email: " hello@example.com " })).toEqual({});
  });
});
