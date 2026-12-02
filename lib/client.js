window.__ModuleLoader__.load({
  id: "@hellonil/dsh-rollback",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.tsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react = require("react");
var import_react_dom = require("react-dom");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client-copy.ts
var zh = {
  edit: "\u7F16\u8F91\u6D88\u606F",
  busy: "\u8BF7\u5148\u505C\u6B62\u5F53\u524D\u4EFB\u52A1\uFF0C\u518D\u7F16\u8F91\u6D88\u606F",
  notice: "\u91CD\u65B0\u53D1\u9001\u540E\uFF0C\u5BF9\u8BDD\u5C06\u4ECE\u8FD9\u6761\u6D88\u606F\u91CD\u65B0\u5F00\u59CB\u3002\u5DF2\u6709\u6587\u4EF6\u4F1A\u4FDD\u7559\u3002",
  shortcuts: "Enter \u91CD\u65B0\u53D1\u9001 \xB7 Shift + Enter \u6362\u884C \xB7 Esc \u53D6\u6D88",
  cancel: "\u53D6\u6D88",
  send: "\u91CD\u65B0\u53D1\u9001",
  saving: "\u6B63\u5728\u91CD\u65B0\u53D1\u9001\u2026",
  failed: "\u6D88\u606F\u91CD\u53D1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"
};
var copy = {
  zh,
  en: {
    edit: "Edit message",
    busy: "Stop the current task before editing this message",
    notice: "Sending again restarts the conversation from this message. Existing files are kept.",
    shortcuts: "Enter to resend \xB7 Shift + Enter for a new line \xB7 Esc to cancel",
    cancel: "Cancel",
    send: "Send again",
    saving: "Sending again\u2026",
    failed: "Could not resend the message. Try again."
  }
};

// src/client.css
var client_default = `.dsh-rollback-pencil {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: calc(28px + var(--dsh-content-font-delta, 0px));
  height: calc(28px + var(--dsh-content-font-delta, 0px));
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}

.dsh-rollback-pencil svg {
  width: calc(16px + var(--dsh-content-font-delta, 0px));
  height: calc(16px + var(--dsh-content-font-delta, 0px));
}

.dsh-rollback-pencil:hover:not([aria-disabled='true']) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dsh-rollback-pencil:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary, Highlight);
  outline-offset: 2px;
}

.dsh-rollback-pencil[aria-disabled='true'] {
  opacity: .5;
  cursor: default;
}

[data-dsh-rollback-editing] {
  align-self: stretch;
  max-width: none;
}

[data-dsh-rollback-editing] > [data-message-bubble],
[data-clock="start"][data-dsh-rollback-editing] {
  display: none;
}

.dsh-rollback-editor {
  box-sizing: border-box;
  display: grid;
  gap: 12px;
  width: 100%;
  min-width: 0;
  padding: 12px;
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
}

.dsh-rollback-editor label {
  font-weight: 600;
}

.dsh-rollback-editor textarea {
  box-sizing: border-box;
  display: block;
  field-sizing: content;
  width: 100%;
  min-width: 0;
  min-height: 5em;
  max-height: 35vh;
  resize: vertical;
  padding: 12px 14px;
  border: var(--dsh-hairline-width, 0.5px) solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
  line-height: 1.5;
}

.dsh-rollback-editor textarea:focus {
  outline: 2px solid var(--dsw-alias-state-business-primary, Highlight);
  outline-offset: -2px;
}

.dsh-rollback-editor footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
}

.dsh-rollback-guidance {
  display: grid;
  flex: 1 1 20rem;
  min-width: 0;
  gap: 4px;
}

.dsh-rollback-editor p {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  overflow-wrap: anywhere;
}

.dsh-rollback-editor p[role='alert'] { color: var(--dsw-alias-state-error-primary); }

.dsh-rollback-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-inline-start: auto;
}

@media (pointer: coarse) {
  .dsh-rollback-editor textarea { font-size: max(16px, 1em); }
}
`;

// src/client.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function EditAction({ useChat, useProjection, useSession, t, edit }) {
  const anchor = (0, import_react.useRef)(null);
  const pencil = (0, import_react.useRef)(null);
  const id = (0, import_react.useId)();
  const [seat, setSeat] = (0, import_react.useState)();
  const [open, setOpen] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const node2 = anchor.current?.closest('[data-chat-node-key][data-chat-flow-kind="user"]');
    const key = node2?.getAttribute("data-chat-node-key");
    const actions = node2?.querySelector('[data-clock="start"]');
    const content = node2?.querySelector("[data-message-bubble], [data-message-attachments]")?.parentElement;
    if (key && content && actions?.querySelectorAll("button").length === 1) setSeat({ key, actions, content });
  }, []);
  const node = useChat((chat) => seat === void 0 ? void 0 : chat.nodes.get(seat.key));
  const reset = useProjection("rollback")?.resets;
  const hiddenKeys = useChat((chat) => reset?.length ? chat.nodes.values().filter(
    (item) => reset.some((range) => item.anchorSeq >= range.startSeq && item.anchorSeq <= range.endSeq)
  ).map((item) => item.key).join("\n") : "");
  const running = useSession((session) => session.running);
  const prompt = node?.kind === "user" ? node.data : void 0;
  const hidden = node !== void 0 && reset?.some((range) => node.anchorSeq >= range.startSeq && node.anchorSeq <= range.endSeq);
  const targetSeq = hidden ? void 0 : prompt?.seq;
  const editing = seat !== void 0 && targetSeq !== void 0 && open;
  const restoreFocus = (0, import_react.useRef)(false);
  (0, import_react.useLayoutEffect)(() => {
    if (!editing || seat === void 0) {
      if (restoreFocus.current) {
        restoreFocus.current = false;
        pencil.current?.focus({ preventScroll: true });
      }
      return;
    }
    seat.content.setAttribute("data-dsh-rollback-editing", "");
    seat.actions.setAttribute("data-dsh-rollback-editing", "");
    return () => {
      seat.content.removeAttribute("data-dsh-rollback-editing");
      seat.actions.removeAttribute("data-dsh-rollback-editing");
    };
  }, [editing, seat]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { ref: anchor, "data-dsh-rollback-anchor": id, hidden: true }),
    seat !== void 0 && hiddenKeys !== "" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: hiddenKeys.split("\n").map(
      (key) => `[data-chat-flow]:has([data-dsh-rollback-anchor="${CSS.escape(id)}"]) [data-chat-node-key="${CSS.escape(key)}"]`
    ).join(",") + "{display:none!important}" }),
    seat !== void 0 && targetSeq !== void 0 && (0, import_react_dom.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          ref: pencil,
          type: "button",
          className: "dsh-rollback-pencil",
          title: t(running ? "busy" : "edit"),
          "aria-label": t("edit"),
          "aria-disabled": running || void 0,
          onClick: () => {
            if (!running) setOpen(true);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconEditOutlineRegular, { "aria-hidden": "true" })
        }
      ),
      seat.actions
    ),
    editing && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      Editor,
      {
        initial: prompt?.content?.filter((block) => block.type === "text").map((block) => block.text ?? "").join("") ?? "",
        submit: (text) => edit(targetSeq, text),
        running,
        t,
        close: (cancelled) => {
          restoreFocus.current = cancelled;
          setOpen(false);
        }
      }
    ), seat.content)
  ] });
}
function Editor({ initial, submit, running, close, t }) {
  const [draft, setDraft] = (0, import_react.useState)(initial);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)();
  const [committed, setCommitted] = (0, import_react.useState)(false);
  const textarea = (0, import_react.useRef)(null);
  const editorId = (0, import_react.useId)();
  const noticeId = (0, import_react.useId)();
  const shortcutsId = (0, import_react.useId)();
  const errorId = (0, import_react.useId)();
  const showShortcuts = !saving && !committed && !running;
  const inFlight = (0, import_react.useRef)(false);
  const composition = (0, import_react.useRef)();
  (0, import_react.useEffect)(() => {
    const observer = (0, import_dsh_client_ui_primitives.observeComposition)(document);
    composition.current = observer;
    return () => {
      observer.dispose();
      composition.current = void 0;
    };
  }, []);
  const send = async () => {
    if (inFlight.current || committed || running || draft.trim() === "") return;
    inFlight.current = true;
    textarea.current?.focus({ preventScroll: true });
    setSaving(true);
    setError(void 0);
    try {
      const result = await submit(draft);
      if (result.ok) close(false);
      else {
        setCommitted(result.error?.details?.committed === true);
        setError(result.error?.message ?? t("failed"));
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t("failed"));
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "form",
    {
      className: "dsh-rollback-editor",
      "aria-label": t("edit"),
      onSubmit: (event) => {
        event.preventDefault();
        void send();
      },
      onKeyDown: (event) => {
        if (composition.current?.guards(event.nativeEvent) || event.key !== "Escape") return;
        event.stopPropagation();
        event.preventDefault();
        if (!inFlight.current) close(true);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { htmlFor: editorId, children: t("edit") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "textarea",
          {
            ref: textarea,
            id: editorId,
            autoFocus: true,
            "aria-describedby": [noticeId, showShortcuts ? shortcutsId : void 0, error ? errorId : void 0].filter(Boolean).join(" "),
            rows: 3,
            value: draft,
            readOnly: saving || committed,
            onChange: (event) => setDraft(event.target.value),
            onKeyDown: (event) => {
              if (event.key !== "Enter") return;
              event.stopPropagation();
              if (event.shiftKey || event.nativeEvent.isComposing || composition.current?.guards(event.nativeEvent)) return;
              event.preventDefault();
              if (!event.repeat) void send();
            }
          }
        ),
        error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: errorId, role: "alert", children: error }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-rollback-guidance", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: noticeId, role: "status", children: t(saving ? "saving" : running ? "busy" : "notice") }),
            showShortcuts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { id: shortcutsId, children: t("shortcuts") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-rollback-controls", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { type: "button", variant: "outline", disabled: saving, onClick: () => close(true), children: t("cancel") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { type: "submit", variant: "primary", disabled: saving || committed || running || draft.trim() === "", children: t("send") })
          ] })
        ] })
      ]
    }
  );
}
var inject = ["slots", "locale", "connection"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register("rollbackEdit", copy), "rollback: editor copy");
  ctx.effect(() => {
    const tag = document.createElement("style");
    tag.dataset.pluginCss = "dsh-rollback";
    tag.textContent = client_default;
    document.head.append(tag);
    return () => {
      tag.remove();
    };
  }, "rollback: editor styles");
  ctx.slots.inject("conversation.chat.user.before", () => ctx.slots.register({
    name: "conversation.chat.user.before",
    locale: "rollbackEdit",
    select(owner) {
      return owner.kind === "user" && owner.source?.kind === "user" ? true : null;
    },
    inject(sessionId) {
      return { edit: (targetSeq, text) => ctx.connection.rpc.call("/api", "rollback/edit", {
        args: { request: { sessionId, targetSeq, text } }
      }) };
    }
  }, EditAction));
}

    return module.exports;
  },
});
