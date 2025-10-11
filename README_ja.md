# @yos0602/js-defer

Golangの `defer` のような機能をJavaScript/TypeScriptで提供するライブラリです。スコープを抜けるタイミングで登録された関数を自動的に実行します。同期処理と非同期処理の両方をサポートしており、リソースのクリーンアップやエラー処理に最適です。

[English](https://github.com/YOS0602/js-defer/blob/main/README.md) | [日本語](https://github.com/YOS0602/js-defer/blob/main/README_ja.md)

## 特徴

- **自動クリーンアップ**: スコープ終了時に登録された関数を自動的に実行。
- **非同期処理対応**: `async/await`を使用した非同期処理にも対応。
- **エラー処理の簡略化**: `try...catch...finally`を明示的に記述する必要がありません。

## インストール

```bash
npm install @yos0602/js-defer
```

## 使い方

### 基本的な使い方

```typescript
import { withDefer } from "@yos0602/js-defer";

await withDefer((defer) => {
  const resource = acquireResource();
  defer(() => releaseResource(resource));

  // リソースを使用する処理
  console.log("Using resource");
});
// スコープ終了時にreleaseResourceが呼び出されます。
```

### 非同期処理の例

```typescript
import { withDefer } from "@yos0602/js-defer";

await withDefer(async (defer) => {
  const resource = await acquireResourceAsync();
  defer(async () => await releaseResourceAsync(resource));

  // リソースを使用する非同期処理
  console.log("Using resource asynchronously");
});
// スコープ終了時にreleaseResourceAsyncが呼び出されます。
```

### エラー処理の例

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

#### シグネチャ

```typescript
function withDefer<T>(
  fn: (defer: (fn: () => void | Promise<void>) => void) => T | Promise<T>
): Promise<T>;
```

#### 引数

- `fn`: `defer`関数を受け取り、任意の処理を行う関数。
  - `defer`: スコープ終了時に実行するクリーンアップ関数を登録するための関数。

#### 戻り値

- `fn`の戻り値をそのまま返します。
