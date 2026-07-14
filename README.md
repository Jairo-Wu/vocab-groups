# 分类背单词

这是一个静态背单词网站，词库来自 `单词.docx`，按空行自动分为 311 组、705 个词。直接打开 `index.html` 即可使用，也可以部署到 Cloudflare Pages。

## 本地使用

打开 `index.html`，或在目录中启动任意静态服务器。

## Cloudflare Pages 部署

项目不需要构建命令，发布目录就是当前目录。

使用 Wrangler 时可以运行：

```powershell
npx wrangler pages deploy . --project-name vocab-groups
```

第一次部署会要求登录 Cloudflare，并在 Cloudflare Pages 中创建或绑定项目。
