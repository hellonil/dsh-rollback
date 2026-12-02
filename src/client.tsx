/** Browser editor for an existing user prompt. */
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, IconEditOutlineRegular, observeComposition } from '@deepseek-ai/dsh-client-ui-primitives'
import { copy, type CopyKey } from './client-copy.ts'
import styles from './client.css' with { type: 'text' }

interface Reset { readonly startSeq: number; readonly endSeq: number }
interface Node {
  readonly key: string
  readonly kind: string
  readonly anchorSeq: number
  readonly data?: { readonly seq?: number; readonly content?: readonly { readonly type: string; readonly text?: string }[] }
}
interface Chat { readonly nodes: { get(key: string): Node | undefined; values(): readonly Node[] } }
interface EditResult {
  readonly ok: boolean
  readonly error?: { readonly message?: string; readonly details?: { readonly committed?: boolean } }
}
interface Props {
  readonly t: (key: CopyKey) => string
  readonly useChat: <T>(select: (snapshot: Chat) => T) => T
  readonly useProjection: (key: string) => { readonly resets?: readonly Reset[] } | undefined
  readonly useSession: <T>(select: (snapshot: { readonly running: boolean }) => T) => T
  readonly edit: (targetSeq: number, text: string) => Promise<EditResult>
}

/** Mounts the editor beside the message content and its pencil beside Copy. */
function EditAction({ useChat, useProjection, useSession, t, edit }: Props) {
  const anchor = useRef<HTMLSpanElement>(null)
  const pencil = useRef<HTMLButtonElement>(null)
  const id = useId()
  const [seat, setSeat] = useState<{ key: string; actions: Element; content: Element }>()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const node = anchor.current?.closest('[data-chat-node-key][data-chat-flow-kind="user"]')
    const key = node?.getAttribute('data-chat-node-key')
    const actions = node?.querySelector('[data-clock="start"]')
    const content = node?.querySelector('[data-message-bubble], [data-message-attachments]')?.parentElement
    // Builds with a native edit button already supply the action.
    if (key && content && actions?.querySelectorAll('button').length === 1) setSeat({ key, actions, content })
  }, [])
  const node = useChat(chat => seat === undefined ? undefined : chat.nodes.get(seat.key))
  const reset = useProjection('rollback')?.resets
  const hiddenKeys = useChat(chat => reset?.length ? chat.nodes.values().filter(item =>
    reset.some(range => item.anchorSeq >= range.startSeq && item.anchorSeq <= range.endSeq),
  ).map(item => item.key).join('\n') : '')
  const running = useSession(session => session.running)
  const prompt = node?.kind === 'user' ? node.data : undefined
  const hidden = node !== undefined && reset?.some(range => node.anchorSeq >= range.startSeq && node.anchorSeq <= range.endSeq)
  const targetSeq = hidden ? undefined : prompt?.seq
  const editing = seat !== undefined && targetSeq !== undefined && open
  const restoreFocus = useRef(false)
  useLayoutEffect(() => {
    if (!editing || seat === undefined) {
      if (restoreFocus.current) {
        restoreFocus.current = false
        pencil.current?.focus({ preventScroll: true })
      }
      return
    }
    // The host owns both elements. Restore their presentation when the editor unmounts.
    seat.content.setAttribute('data-dsh-rollback-editing', '')
    seat.actions.setAttribute('data-dsh-rollback-editing', '')
    return () => {
      seat.content.removeAttribute('data-dsh-rollback-editing')
      seat.actions.removeAttribute('data-dsh-rollback-editing')
    }
  }, [editing, seat])
  return <>
    <span ref={anchor} data-dsh-rollback-anchor={id} hidden />
    {seat !== undefined && hiddenKeys !== '' && <style>{hiddenKeys.split('\n').map(key =>
      `[data-chat-flow]:has([data-dsh-rollback-anchor="${CSS.escape(id)}"]) [data-chat-node-key="${CSS.escape(key)}"]`,
    ).join(',') + '{display:none!important}'}</style>}
    {seat !== undefined && targetSeq !== undefined && createPortal(
      <button ref={pencil} type="button" className="dsh-rollback-pencil" title={t(running ? 'busy' : 'edit')}
        aria-label={t('edit')} aria-disabled={running || undefined} onClick={() => { if (!running) setOpen(true) }}>
        <IconEditOutlineRegular aria-hidden="true" />
      </button>, seat.actions,
    )}
    {editing && createPortal(<Editor
      initial={prompt?.content?.filter(block => block.type === 'text').map(block => block.text ?? '').join('') ?? ''}
      submit={text => edit(targetSeq, text)} running={running} t={t}
      close={cancelled => { restoreFocus.current = cancelled; setOpen(false) }} />, seat.content)}
  </>
}

/** Edit the prompt inline and retain its draft while the resend is pending. */
function Editor({ initial, submit, running, close, t }: {
  initial: string
  submit: (text: string) => Promise<EditResult>
  running: boolean
  close: (cancelled: boolean) => void
  t: Props['t']
}) {
  const [draft, setDraft] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()
  const [committed, setCommitted] = useState(false)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const editorId = useId()
  const noticeId = useId()
  const shortcutsId = useId()
  const errorId = useId()
  const showShortcuts = !saving && !committed && !running
  const inFlight = useRef(false)
  const composition = useRef<ReturnType<typeof observeComposition>>()
  useEffect(() => {
    const observer = observeComposition(document)
    composition.current = observer
    return () => { observer.dispose(); composition.current = undefined }
  }, [])
  const send = async () => {
    if (inFlight.current || committed || running || draft.trim() === '') return
    inFlight.current = true
    // The controls lose focus when disabled. Keep focus inside the editor.
    textarea.current?.focus({ preventScroll: true })
    setSaving(true)
    setError(undefined)
    try {
      const result = await submit(draft)
      if (result.ok) close(false)
      else {
        setCommitted(result.error?.details?.committed === true)
        setError(result.error?.message ?? t('failed'))
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('failed'))
    } finally {
      inFlight.current = false
      setSaving(false)
    }
  }
  return <form className="dsh-rollback-editor" aria-label={t('edit')}
    onSubmit={event => { event.preventDefault(); void send() }}
    onKeyDown={event => {
      if (composition.current?.guards(event.nativeEvent) || event.key !== 'Escape') return
      event.stopPropagation()
      event.preventDefault()
      if (!inFlight.current) close(true)
    }}>
    <label htmlFor={editorId}>{t('edit')}</label>
    <textarea ref={textarea} id={editorId} autoFocus aria-describedby={
      [noticeId, showShortcuts ? shortcutsId : undefined, error ? errorId : undefined].filter(Boolean).join(' ')
    } rows={3} value={draft} readOnly={saving || committed}
      onChange={event => setDraft(event.target.value)}
      onKeyDown={event => {
        if (event.key !== 'Enter') return
        event.stopPropagation()
        if (event.shiftKey || event.nativeEvent.isComposing || composition.current?.guards(event.nativeEvent)) return
        event.preventDefault()
        if (!event.repeat) void send()
      }} />
    {error && <p id={errorId} role="alert">{error}</p>}
    <footer>
      <div className="dsh-rollback-guidance">
        <p id={noticeId} role="status">{t(saving ? 'saving' : running ? 'busy' : 'notice')}</p>
        {showShortcuts && <p id={shortcutsId}>{t('shortcuts')}</p>}
      </div>
      <div className="dsh-rollback-controls">
        <Button type="button" variant="outline" disabled={saving} onClick={() => close(true)}>{t('cancel')}</Button>
        <Button type="submit" variant="primary" disabled={saving || committed || running || draft.trim() === ''}>
          {t('send')}
        </Button>
      </div>
    </footer>
  </form>
}

interface ClientContext {
  effect(run: () => () => void, label: string): void
  locale: { register(namespace: string, dictionaries: typeof copy): () => void }
  connection: { rpc: { call(channel: string, endpoint: string, payload: object): Promise<EditResult> } }
  slots: {
    inject(name: string, register: () => () => void): void
    register(spec: object, component: typeof EditAction): () => void
  }
}

/** Client services for the message slot and its authorized Host call. */
export const inject = ['slots', 'locale', 'connection']

/** Bind the legacy message action and its stylesheet to the plugin lifetime. @param ctx Client context. */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register('rollbackEdit', copy), 'rollback: editor copy')
  ctx.effect(() => {
    const tag = document.createElement('style')
    tag.dataset.pluginCss = 'dsh-rollback'
    tag.textContent = styles
    document.head.append(tag)
    return () => { tag.remove() }
  }, 'rollback: editor styles')
  ctx.slots.inject('conversation.chat.user.before', () => ctx.slots.register({
    name: 'conversation.chat.user.before', locale: 'rollbackEdit',
    select(owner: { kind: string; source?: { kind?: string } }) {
      return owner.kind === 'user' && owner.source?.kind === 'user' ? true : null
    },
    inject(sessionId: string) {
      return { edit: (targetSeq: number, text: string) => ctx.connection.rpc.call('/api', 'rollback/edit', {
        args: { request: { sessionId, targetSeq, text } },
      }) }
    },
  }, EditAction))
}
