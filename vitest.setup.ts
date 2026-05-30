import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => {
  cleanup();
});

// React Flow relies on these browser APIs that jsdom does not implement.
class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

globalThis.ResizeObserver =
  globalThis.ResizeObserver ?? (ResizeObserverStub as unknown as typeof ResizeObserver);

if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

if (!("DataTransfer" in window)) {
  class DataTransferStub {
    private store = new Map<string, string>();
    dropEffect = "none";
    effectAllowed = "all";
    setData(type: string, value: string): void {
      this.store.set(type, value);
    }
    getData(type: string): string {
      return this.store.get(type) ?? "";
    }
  }
  Object.defineProperty(window, "DataTransfer", {
    writable: true,
    value: DataTransferStub,
  });
}
