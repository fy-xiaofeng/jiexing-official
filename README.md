# 界行（Jiexing）官方主页与公开软件发布仓

本仓库用于托管：
1. **界行官方产品主页（GitHub Pages）**：https://fy-xiaofeng.github.io/jiexing-official/
2. **界行 Windows 客户端公开安装包（GitHub Releases）**：https://github.com/fy-xiaofeng/jiexing-official/releases

> 核心客户端源码位于私有仓库，本仓库仅发布静态官网与编译后的正式版安装包。

## 如何发布新版本客户端

在 GitHub Releases 页面创建新 Release（例如 `v0.2.0`）并上传 Windows 安装包（`.exe` / `.msi` / `.zip`）：

```bash
gh release create v0.2.0 ./Jiexing-Setup-v0.2.0.exe \
  --repo fy-xiaofeng/jiexing-official \
  --title "界行 v0.2.0" \
  --notes "新增免登录画中画、在线模板库与 Native Messaging 浏览器扩展直连。"
```

发布完成后，官网首页会自动读取最新 Release 的版本号、安装包大小与直链下载地址，无需手动修改网页代码。

## 相关开源生态

- 官方 Agent Skills：https://github.com/fy-xiaofeng/jiexing-skills
- 社区脚本插件库：https://github.com/fy-xiaofeng/jiexing-plugins
- 在线成熟流程模板库：https://github.com/fy-xiaofeng/jiexing-templates
- Chrome 官方浏览器扩展：https://chromewebstore.google.com/detail/ljfnlclhcdgaelbfdmenmonomhlajgnc
