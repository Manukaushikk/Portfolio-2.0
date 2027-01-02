import { cleanup, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { Button, type ButtonProps } from "./button";

const Address = () => <output>{useLocation().pathname}</output>;
const show = (props: ButtonProps) => render(<MemoryRouter><Button {...props} /><Address /></MemoryRouter>);
const address = () => screen.getByRole("status").textContent;

describe("Button", () => {
  afterEach(cleanup);

  it("changes page inside the app for a page address", () => {
    show({ label: "View My Work", href: "/projects" });
    fireEvent.click(screen.getByRole("link", { name: "View My Work" }));
    expect(address()).toBe("/projects");
  });

  it.each([
    ["a download", { href: "/pdfs/Manu_CV.pdf", download: "CV.pdf" }],
    ["mail", { href: "mailto:someone@example.com" }],
    ["another site", { href: "https://example.com/" }],
  ])("leaves %s to the browser", (_, props) => {
    show({ label: "Go", ...props });
    const link = screen.getByRole("link", { name: "Go" });
    const click = createEvent.click(link);
    // The browser would act on this click. jsdom cannot, so it is stopped after React has seen it.
    window.addEventListener("click", (event) => event.preventDefault(), { once: true });
    fireEvent(link, click);
    expect(address()).toBe("/");
    expect(link.getAttribute("href")).toBe(props.href);
  });

  it("keeps its name when only the icon shows", () => {
    show({ label: "Open menu", iconOnly: true, icon: <svg aria-hidden /> });
    expect(screen.getByRole("button", { name: "Open menu" }).textContent).toBe("");
  });
});
