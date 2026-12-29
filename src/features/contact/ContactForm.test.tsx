import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "./ContactForm";
import { sendContactMessage } from "./sendContactMessage";

vi.mock("./sendContactMessage", () => ({ sendContactMessage: vi.fn() }));

const sendMock = vi.mocked(sendContactMessage);

afterEach(() => {
  cleanup();
  sendMock.mockReset();
});

describe("ContactForm", () => {
  it("shows field errors and does not submit invalid data", async () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Enter your name")).toBeTruthy();
    expect(screen.getByText("Enter your email address")).toBeTruthy();
    expect(screen.getByText("Enter a subject")).toBeTruthy();
    expect(screen.getByText("Enter a message")).toBeTruthy();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("sends a complete message and reports success", async () => {
    sendMock.mockResolvedValue(undefined);
    render(<ContactForm />);
    fireEvent.change(screen.getByRole("textbox", { name: /Full name/ }), { target: { value: "Manu" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Email/ }), { target: { value: "hello@example.com" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Subject/ }), { target: { value: "Frontend role" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Message/ }), { target: { value: "I would like to connect." } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => expect(sendMock).toHaveBeenCalledWith({
      name: "Manu",
      email: "hello@example.com",
      subject: "Frontend role",
      message: "I would like to connect.",
    }));
    expect(await screen.findByText(/Message sent/)).toBeTruthy();
  });

  it("sends once when submitted repeatedly, and never claims success early", () => {
    sendMock.mockReturnValue(new Promise(() => {}));
    render(<ContactForm />);
    fireEvent.change(screen.getByRole("textbox", { name: /Full name/ }), { target: { value: "Manu" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Email/ }), { target: { value: "hello@example.com" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Subject/ }), { target: { value: "Frontend role" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Message/ }), { target: { value: "I would like to connect." } });
    const form = screen.getByRole("form", { name: "Send a message" });
    fireEvent.submit(form);
    fireEvent.submit(form);

    expect(sendMock).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Message sent/)).toBeNull();
  });

  it("shows a recoverable message when delivery fails", async () => {
    sendMock.mockRejectedValue(new Error("provider unavailable"));
    render(<ContactForm />);
    fireEvent.change(screen.getByRole("textbox", { name: /Full name/ }), { target: { value: "Manu" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Email/ }), { target: { value: "hello@example.com" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Subject/ }), { target: { value: "Frontend role" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Message/ }), { target: { value: "I would like to connect." } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText(/could not be sent/)).toBeTruthy();
  });
});
