import { describe, it, expect, vi, afterEach } from "vitest";
import { withDefer } from "./index.js";

afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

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

describe("withDefer - Error Handling", () => {
  it("should execute deferred functions even if an error occurs in fn", async () => {
    const cleanup = vi.fn();
    const errorFn = vi.fn(() => {
      throw new Error("Test error");
    });

    await expect(
      withDefer((defer) => {
        defer(cleanup);
        errorFn();
      })
    ).rejects.toThrow("Test error");

    expect(cleanup).toHaveBeenCalledTimes(1);
  });

  it("should catch and log errors in deferred functions", async () => {
    const errorLog = vi.spyOn(console, "error").mockImplementationOnce(() => {
      // Mock implementation to suppress console output during tests
    });
    const cleanupWithError = vi.fn(() => {
      throw new Error("Cleanup error");
    });

    await withDefer((defer) => {
      defer(cleanupWithError);
    });

    expect(errorLog).toHaveBeenCalled();
  });
});

describe("withDefer - Multiple defer functions", () => {
  it("should execute multiple deferred functions in reverse order", async () => {
    const cleanup1 = vi.fn();
    const cleanup2 = vi.fn();
    const cleanup3 = vi.fn();

    await withDefer((defer) => {
      defer(cleanup1);
      defer(cleanup2);
      defer(cleanup3);
    });

    expect(cleanup3).toHaveBeenCalledTimes(1);
    expect(cleanup2).toHaveBeenCalledTimes(1);
    expect(cleanup1).toHaveBeenCalledTimes(1);

    expect(cleanup3).toHaveBeenCalledBefore(cleanup2);
    expect(cleanup2).toHaveBeenCalledBefore(cleanup1);
  });
});

describe("withDefer - Async Support", () => {
  it("should handle asynchronous deferred functions correctly", async () => {
    const cleanup1 = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
    const cleanup2 = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5));
    });

    await withDefer(async (defer) => {
      defer(cleanup1);
      defer(cleanup2);
      return Promise.resolve();
    });

    expect(cleanup1).toHaveBeenCalledTimes(1);
    expect(cleanup2).toHaveBeenCalledTimes(1);
    expect(cleanup2).toHaveBeenCalledBefore(cleanup1);
  });
});

describe("withDefer - Cleanup Function Errors", () => {
  it("should continue executing other deferred functions even if one throws an error", async () => {
    const cleanup1 = vi.fn();
    const cleanupWithError = vi.fn(() => {
      throw new Error("Cleanup error");
    });
    const cleanup2 = vi.fn();

    await withDefer((defer) => {
      defer(cleanup1);
      defer(cleanupWithError);
      defer(cleanup2);
    });

    expect(cleanup1).toHaveBeenCalledTimes(1);
    expect(cleanupWithError).toHaveBeenCalledTimes(1);
    expect(cleanup2).toHaveBeenCalledTimes(1);
  });
});

describe("withDefer - Return Value", () => {
  it("should return the value from a synchronous function", async () => {
    const result = await withDefer(() => {
      return "value";
    });

    expect(result).toBe("value");
  });

  it("should return the value from an asynchronous function", async () => {
    const result = await withDefer(async () => {
      return Promise.resolve("value");
    });

    expect(result).toBe("value");
  });
});
