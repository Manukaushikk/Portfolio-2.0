import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useSceneStart } from "./useSceneStart";

describe("useSceneStart", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("waits for the first scroll on touch devices, then stays started", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useSceneStart(true));
    act(() => void vi.advanceTimersByTime(60_000));
    expect(result.current).toBe(false);
    act(() => void window.dispatchEvent(new Event("scroll")));
    expect(result.current).toBe(true);
  });

  it("starts once the page is idle on computers", () => {
    let whenIdle = () => {};
    vi.stubGlobal("requestIdleCallback", (callback: () => void) => { whenIdle = callback; return 1; });
    vi.stubGlobal("cancelIdleCallback", vi.fn());
    const { result } = renderHook(() => useSceneStart(false));
    expect(result.current).toBe(false);
    act(() => whenIdle());
    expect(result.current).toBe(true);
  });

  it("uses a short timer in Safari, and cancels it when the page goes away", () => {
    vi.useFakeTimers();
    const first = renderHook(() => useSceneStart(false));
    act(() => void vi.advanceTimersByTime(300));
    expect(first.result.current).toBe(true);
    const second = renderHook(() => useSceneStart(false));
    second.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
