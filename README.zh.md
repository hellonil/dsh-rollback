# dsh-rollback

[English](https://github.com/hellonil/dsh-rollback#readme) · 简体中文

编辑 DeepSeek Harness 中已经发送的提示词，从这条消息重新开始同一个会话。原消息附件和工作区文件会保留。

![回退示意图，展示编辑位置、被替换的后续内容和重发后的会话走向](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/hero.png)

## 使用示例

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/example.png)

1. 点击用户消息旁、复制按钮附近的铅笔图标。
2. 修改提示词，点击「重新发送」。点击「取消」或按 `Esc` 可放弃草稿。

例如，将较早一条提示词里的文件名改对。下一轮会从修正后的提示词继续，并保留该消息之前的聊天上下文与原附件。

## 安装

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/install.png)

通过 npm 安装到 DSH 的 `web` 配置。

```sh
dsh plugin --profile web add @hellonil/dsh-rollback
```

也可以安装 GitHub Release 安装包。

```sh
dsh plugin --profile web add https://github.com/hellonil/dsh-rollback/releases/download/v0.1.0/deepseek-ai-dsh-rollback-0.1.0.tgz
```

适用 DeepSeek Harness `0.2.3-alpha.2`。在 DSH Web 的「插件」中按需启用组合包，然后刷新页面。

<details>
<summary>从本地检出安装</summary>

```sh
npm pack
dsh plugin --profile web add ./hellonil-dsh-rollback-0.1.0.tgz
```

</details>

## 数据与兼容性

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/behavior.png)

编辑在同一个会话里生效。被替换的后续内容会从可见聊天和模型上下文中隐藏，原始会话日志仍保留这些事件供重放。

插件先检查运行中的 Agent 和子 Agent，再等待当前会话拥有的运行中任务停止。`jobStopTimeoutMs` 默认 10 秒。如果提交编辑前等待失败，会话历史保持原状。已经收到停止请求的任务仍可能停止。

<details>
<summary>重置记录与错误码</summary>

`ctx.rollback.editPrompt(agent, { targetSeq, content }, signal)` 写入带 `surfaceOp` 替换区间的 `user/message` 记录。`rollback` 投影把区间提供给聊天客户端。`RollbackError` 区分 `busy`、`target`、`content`、`unbalanced` 和 `committed`。最后一种表示重置已生效，重发仍待处理。

</details>

## 开发与许可

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/develop.png)

安装开发依赖，将 `DSH_SOURCE_ROOT` 指向同版本且已构建的 DSH 源码检出目录，然后执行 `pnpm run build:host` 和 `pnpm run build:client`。

[MIT](https://github.com/hellonil/dsh-rollback/blob/main/LICENSE).
