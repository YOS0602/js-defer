`semantic-release` パッケージを利用した自動リリースワークフローがちゃんと動作するかよくわかっていないため、npmレジストリへの手動での公開手順をメモしておく。

# npm パッケージ公開手順

以下は、`@yos0602/js-defer` を手動で npm に公開する手順です。

## 1. 必要な準備

1. **npm アカウントの確認**:
   - npm にログインしていることを確認します。
   ```bash
   npm whoami
   ```
   - ログインしていない場合:
   ```bash
   npm login
   ```

2. **`package.json` の確認**:
   - `name`, `version`, `description`, `publishConfig.access` などが正しいか確認します。
   - スコープ付きパッケージの場合、`publishConfig.access` が `public` に設定されていることを確認してください。

3. **ビルドの確認**:
   - 最新のビルドが生成されていることを確認します。
   ```bash
   npm run build
   ```

4. **テストの実行**:
   - すべてのテストが成功していることを確認します。
   ```bash
   npm test
   ```

## 2. バージョンの更新

1. **バージョン番号の更新**:
   - パッチバージョンを更新:
   ```bash
   npm version patch
   ```
   - マイナーバージョンを更新:
   ```bash
   npm version minor
   ```
   - メジャーバージョンを更新:
   ```bash
   npm version major
   ```

2. **更新後の公開**:
   - 再度 `npm publish` を実行します。

## 3. パッケージの公開

1. **公開前の確認**:
   - 実際に公開される内容を確認します。
   ```bash
   npm pack
   ```
   - 出力された `.tgz` ファイルを解凍して、内容を確認します。

2. **公開コマンドの実行**:
   - パッケージを公開します。
   ```bash
   npm publish --access public
   ```

3. **公開の確認**:
   - npm レジストリで公開されたことを確認します。
   ```bash
   npm view @yos0602/js-defer
   ```

## 4. トラブルシューティング

1. **エラー: `403 Forbidden`**:
   - アクセス権限が不足している可能性があります。
   - スコープ付きパッケージの場合、`--access public` を指定してください。

2. **エラー: `402 Payment Required`**:
   - スコープ付きパッケージがデフォルトで private として扱われています。
   - `package.json` に以下を追加してください:
     ```json
     "publishConfig": {
       "access": "public"
     }
     ```

3. **エラー: `Version already exists`**:
   - `package.json` の `version` を更新してください。
   ```bash
   npm version patch
   ```
