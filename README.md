# dsh-rollback

English · [简体中文](https://github.com/hellonil/dsh-rollback/blob/main/README.zh.md)

Edit a sent prompt and restart the same DeepSeek Harness conversation from that message. The original attachments and workspace files stay in place.

![Rollback diagram showing the edited prompt, the replaced tail, and the new branch after resending](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/hero.png)

## Quick example

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/example.png)

1. Click the pencil next to **Copy** on a user message.
2. Revise the prompt and select **Send again**. Choose **Cancel** or press `Esc` to discard the draft.

For example, correct the target file name in an earlier prompt. The next turn starts from the corrected prompt with the earlier chat context and original attachments.

## Installation

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/install.png)

Install from npm with DSH’s `web` profile.

```sh
dsh plugin --profile web add @hellonil/dsh-rollback
```

Alternatively, install the GitHub Release package.

```sh
dsh plugin --profile web add https://github.com/hellonil/dsh-rollback/releases/download/v0.1.0/deepseek-ai-dsh-rollback-0.1.0.tgz
```

Requires DeepSeek Harness `0.2.3-alpha.2`. Open **Plugins** in DSH Web, enable the bundle if needed, and refresh.

<details>
<summary>Install from a local checkout</summary>

```sh
npm pack
dsh plugin --profile web add ./hellonil-dsh-rollback-0.1.0.tgz
```

</details>

## Data and compatibility

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/behavior.png)

The replacement runs in the same session. The old tail disappears from visible chat and model context. The raw session log retains the original events for replay.

The plugin checks for active agents and children, then waits for running jobs owned by the session to stop. `jobStopTimeoutMs` defaults to 10 seconds. If the wait fails before the edit commits, the conversation history stays intact. Jobs that already received a stop request may still stop.

<details>
<summary>Reset record and error codes</summary>

`ctx.rollback.editPrompt(agent, { targetSeq, content }, signal)` commits a `user/message` shadow node with a `surfaceOp` replacement interval. The `rollback` projection publishes the intervals to chat clients. `RollbackError` distinguishes `busy`, `target`, `content`, `unbalanced`, and `committed`. The last code means the replacement committed and the resend is still pending.

</details>

## Development and license

![](https://raw.githubusercontent.com/hellonil/dsh-rollback/main/docs/assets/develop.png)

Install the development dependencies. Set `DSH_SOURCE_ROOT` to a built checkout of the matching DSH version. Run `pnpm run build:host` and `pnpm run build:client`.

[MIT](https://github.com/hellonil/dsh-rollback/blob/main/LICENSE).
