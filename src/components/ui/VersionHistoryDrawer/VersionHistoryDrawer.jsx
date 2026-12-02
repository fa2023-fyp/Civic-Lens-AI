import { Drawer } from '../Drawer/Drawer.jsx';

export function VersionHistoryDrawer({ open, onClose, versions = [] }) {
  return (
    <Drawer open={open} onClose={onClose} title="Version history">
      {versions.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>No history available.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {versions.map((v, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: 'var(--space-3)',
                padding: 'var(--space-3)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-2)',
                background: 'var(--bg)',
                fontSize: 'var(--text-sm)',
              }}
            >
              <div style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>{v.time}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <strong>{v.editor}</strong>
                  {v.changeType && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        inlineSize: '4px',
                        blockSize: '4px',
                        borderRadius: 'var(--radius-pill)',
                        background: v.changeType === 'add' ? 'var(--emerald-600)' : v.changeType === 'remove' ? 'var(--red-600)' : 'var(--brand-600)',
                      }}
                      aria-label={v.changeType === 'add' ? 'Added' : v.changeType === 'remove' ? 'Removed' : 'Changed'}
                    />
                  )}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>{v.summary}</div>
                {v.diff && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', marginBlockStart: 'var(--space-2)', fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono, monospace)' }}>
                    {v.diff.map((d, di) => (
                      <div
                        key={di}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 'var(--space-2)',
                          paddingInlineStart: 'var(--space-2)',
                          borderInlineStart: `2px solid ${d.type === 'add' ? 'var(--emerald-600)' : d.type === 'remove' ? 'var(--red-600)' : 'var(--brand-600)'}`,
                          color: d.type === 'add' ? 'var(--emerald-700)' : d.type === 'remove' ? 'var(--red-700)' : 'var(--text)',
                        }}
                      >
                        <span style={{ flexShrink: 0 }}>{d.type === 'add' ? '+ ' : d.type === 'remove' ? '− ' : '~ '}</span>
                        <span>{d.path}: {d.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
}
export default VersionHistoryDrawer;
