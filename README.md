# @yos0602/js-defer

A library that provides Golang-like `defer` functionality in JavaScript/TypeScript. It automatically executes registered functions when the scope is exited. Supports both synchronous and asynchronous operations, making it ideal for resource cleanup and error handling.

[English](https://github.com/YOS0602/js-defer/blob/main/README.md) | [日本語](https://github.com/YOS0602/js-defer/blob/main/README_ja.md)

## Features

- **Automatic Cleanup**: Automatically executes registered functions when the scope ends.
- **Asynchronous Support**: Works seamlessly with `async/await` for asynchronous operations.
- **Simplified Error Handling**: Eliminates the need for explicit `try...catch...finally` blocks.

## Installation

```bash
npm install @yos0602/js-defer
```

## Usage

### Basic Usage

```typescript
import { withDefer } from "@yos0602/js-defer";

await withDefer((defer) => {
  const resource = acquireResource();
  defer(() => releaseResource(resource));

  // Use the resource
  console.log("Using resource");
});
// releaseResource is called when the scope ends.
```

### Asynchronous Example

```typescript
import { withDefer } from "@yos0602/js-defer";

await withDefer(async (defer) => {
  const resource = await acquireResourceAsync();
  defer(async () => await releaseResourceAsync(resource));

  // Use the resource asynchronously
  console.log("Using resource asynchronously");
});
// releaseResourceAsync is called when the scope ends.
```

### Error Handling Example

```typescript
import { withDefer } from "@yos0602/js-defer";

try {
  await withDefer((defer) => {
    defer(() => console.log("Cleanup 1"));
    defer(() => console.log("Cleanup 2"));

    throw new Error("Something went wrong");
  });
} catch (error) {
  console.error("Caught error:", error);
}
// Cleanup 2
// Cleanup 1
// Caught error: Something went wrong
```

## API

### `withDefer`

#### Signature

```typescript
function withDefer<T>(
  fn: (defer: (fn: () => void | Promise<void>) => void) => T | Promise<T>
): Promise<T>;
```

#### Parameters

- `fn`: A function that receives the `defer` function to register cleanup tasks.
  - `defer`: A function to register cleanup tasks to be executed when the scope ends.

#### Returns

- Returns the result of the `fn` function.
