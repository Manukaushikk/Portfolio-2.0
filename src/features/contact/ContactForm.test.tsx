import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "./ContactForm";
import { DeliveryUnconfirmedError } from "./DeliveryUnconfirmedError";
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

  const fill = () => {
    fireEvent.change(screen.getByRole("textbox", { name: /Full name/ }), { target: { value: "Manu" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Email/ }), { target: { value: "hello@example.com" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Subject/ }), { target: { value: "Frontend role" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Message/ }), { target: { value: "I would like to connect." } });
  };
  const send = () => fireEvent.click(screen.getByRole("button", { name: "Send message" }));

  it("shows a loading state and reports success only once delivery is accepted", async () => {
    let accept = () => {};
    sendMock.mockReturnValue(new Promise<void>((resolve) => { accept = resolve; }));
    render(<ContactForm />);
    fill();
    send();

    const form = screen.getByRole("form", { name: "Send a message" });
    expect(form.getAttribute("aria-busy")).toBe("true");
    expect(screen.queryByText(/Message sent/)).toBeNull();

    accept();
    expect(await screen.findByText(/Message sent/)).toBeTruthy();
  });

  it("keeps the typed text after a failure so it can be sent again", async () => {
    sendMock.mockRejectedValueOnce(new Error("provider unavailable")).mockResolvedValueOnce(undefined);
    render(<ContactForm />);
    fill();
    send();

    expect(await screen.findByText(/could not be sent/)).toBeTruthy();
    expect(screen.getByRole<HTMLTextAreaElement>("textbox", { name: /Message/ }).value).toBe("I would like to connect.");

    send();
    expect(await screen.findByText(/Message sent/)).toBeTruthy();
  });

  it("says delivery is unconfirmed when the provider does not answer", async () => {
    sendMock.mockRejectedValue(new DeliveryUnconfirmedError());
    render(<ContactForm />);
    fill();
    send();

    expect(await screen.findByText(/could not be confirmed/)).toBeTruthy();
    expect(screen.queryByText(/Message sent/)).toBeNull();
  });

  it("sends nothing when the hidden trap field is filled", () => {
    const { container } = render(<ContactForm />);
    fill();
    fireEvent.change(container.querySelector('[name="contact_trap"]')!, { target: { value: "bot" } });
    send();

    expect(sendMock).not.toHaveBeenCalled();
    expect(screen.queryByText(/Message sent/)).toBeNull();
  });

  it("sends once however many times the button is clicked", () => {
    sendMock.mockReturnValue(new Promise(() => {}));
    render(<ContactForm />);
    fill();
    const button = screen.getByRole("button", { name: "Send message" });
    for (let click = 0; click < 5; click += 1) fireEvent.click(button);

    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("returns an empty, focused form after a successful submission", async () => {
    sendMock.mockResolvedValue(undefined);
    render(<ContactForm />);
    fill();
    send();
    fireEvent.click(await screen.findByRole("button", { name: "Send another message" }));

    for (const label of [/Full name/, /Email/, /Subject/, /Message/]) {
      expect(screen.getByRole<HTMLInputElement>("textbox", { name: label }).value).toBe("");
    }
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: /Full name/ }));
  });
});
