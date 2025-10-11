import { describe, it, expect, vi } from "vitest";
import { withDefer } from "./index.js";

describe("withDefer - Basic Functionality", () => {
  it("should execute deferred functions when the scope ends", async () => {
    const cleanup = vi.fn();

    await withDefer((defer) => {
      defer(cleanup);
    });

    expect(cleanup).toHaveBeenCalledTimes(1);
  });

  it("should work with synchronous operations", async () => {
    const cleanup = vi.fn();

    await withDefer((defer) => {
      defer(cleanup);
      // Synchronous operation
      const value = 1;
      expect(value).toBe(1);
    });

    expect(cleanup).toHaveBeenCalledTimes(1);
  });

  it("should work with asynchronous operations", async () => {
    const cleanup = vi.fn();

    await withDefer(async (defer) => {
      defer(cleanup);
      // Asynchronous operation
      const value = await Promise.resolve(1);
      expect(value).toBe(1);
    });

    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
