/** Labels and confirmation for the message editor. */
const zh = {
  edit: '编辑消息',
  busy: '请先停止当前任务，再编辑消息',
  notice: '重新发送后，对话将从这条消息重新开始。已有文件会保留。',
  shortcuts: 'Enter 重新发送 · Shift + Enter 换行 · Esc 取消',
  cancel: '取消',
  send: '重新发送',
  saving: '正在重新发送…',
  failed: '消息重发失败，请重试',
}

/** Translation keys used by the editor. */
export type CopyKey = keyof typeof zh

/** Editor dictionaries registered for the lifetime of the client plugin. */
export const copy = {
  zh,
  en: {
    edit: 'Edit message',
    busy: 'Stop the current task before editing this message',
    notice: 'Sending again restarts the conversation from this message. Existing files are kept.',
    shortcuts: 'Enter to resend · Shift + Enter for a new line · Esc to cancel',
    cancel: 'Cancel',
    send: 'Send again',
    saving: 'Sending again…',
    failed: 'Could not resend the message. Try again.',
  } satisfies Record<CopyKey, string>,
}
