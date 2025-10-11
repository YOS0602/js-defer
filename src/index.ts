export async function withDefer<T>(
  fn: (defer: (fn: () => void | Promise<void>) => void) => T | Promise<T>
): Promise<void> {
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
    await fn(defer);
  } finally {
    for (const cleanupFn of cleanupFunctions.reverse()) {
      await cleanupFn();
    }
  }
}
