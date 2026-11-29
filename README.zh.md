# dsh-rollback

[English](README.md) | 中文

在 DeepSeek Harness 中编辑已经发送的提示词，从该条消息重新开始当前会话。重新发送时保留原消息附件和已有工作区文件。

## 安装

使用 DeepSeek Harness `0.2.3-alpha.2`。将 GitHub Release 的安装包添加到 `web` 配置。

```sh
dsh plugin --profile web add https://github.com/hellonil/dsh-rollback/releases/download/v0.1.0/deepseek-ai-dsh-rollback-0.1.0.tgz
```

也可以在本仓库的本地检出目录中打包安装。

```sh
npm pack
dsh plugin --profile web add ./deepseek-ai-dsh-rollback-0.1.0.tgz
```

在 Web 界面打开「插件」，按需启用此组合包并刷新页面。

## 使用

1. 单击用户消息旁、复制按钮附近的铅笔图标。
2. 修改提示词，再选择「重新发送」。选择「取消」或按 `Esc` 可放弃草稿。

编辑在同一个会话中生效。被替换的后续内容会从当前聊天和模型上下文中隐藏，原始会话日志仍保留这些记录。

## 重新发送失败时

插件会先检查正在运行的 Agent 和子 Agent，并等待当前会话所拥有的运行中任务停止。`jobStopTimeoutMs` 默认是 10 秒。等待失败时，会话历史保留，已经收到停止请求的任务可能在停止中。若重置已提交而重发仍待处理，插件会返回 `committed` 错误。

## 开发

安装开发依赖后，使用 `DSH_SOURCE_ROOT=/absolute/path/to/deepseek-harness pnpm run build:host` 构建宿主入口，再用 `pnpm run build:client` 构建 Web 入口。`DSH_SOURCE_ROOT` 指向同一目标版本且已经构建的 DSH 源码检出目录。

## 许可证

[MIT](LICENSE)。
