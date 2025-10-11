/**
 * A function that provides Golang-like `defer` functionality in JavaScript/TypeScript.
 * It allows you to register cleanup functions that will be executed when the current scope ends.
 */
export async function withDefer<T>(
  fn: (
    /**
     * Registers a cleanup function to be executed when the scope ends.
     * @param fn - The cleanup function to register. Can be synchronous or asynchronous.
     */
    defer: (fn: () => void | Promise<void>) => void
  ) => T | Promise<T>
): Promise<T> {
  const cleanupFunctions: (() => Promise<void>)[] = [];

  const defer = (cleanupFn: () => void | Promise<void>) => {
    cleanupFunctions.push(async () => {
      try {
        await cleanupFn();
      } catch (error) {
        console.error("Error during executing defer function:", error);
      }
    });
  };

  try {
    return await fn(defer);
  } finally {
    for (const cleanupFn of cleanupFunctions.reverse()) {
      await cleanupFn();
    }
  }
}
