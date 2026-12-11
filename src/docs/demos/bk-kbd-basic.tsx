export default function BkKbdBasicDemo() {
  const shortcuts = [
    { label: '全局检索', keys: ['⌘', 'K'] },
    { label: '提交指令', keys: ['⌘', '↵'] },
    { label: '取消弹窗', keys: ['⌘', '.'] },
    { label: '切换网格', keys: ['⇧', 'G'] },
  ]

  return (
    <div className="grid w-full max-w-[380px] grid-cols-2 gap-3">
      {shortcuts.map((s) => (
        <div
          key={s.label}
          className="flex items-center justify-between rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ui"
        >
          <span className="text-muted-foreground">{s.label}</span>
          <span className="inline-flex items-center gap-1">
            {s.keys.map((k) => (
              <kbd key={k} className="bk-kbd">
                {k}
              </kbd>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}
