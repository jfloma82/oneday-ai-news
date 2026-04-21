/* ============================================================
   Router — hash-based, lightweight
   route format: #/type/id or #/section
   ============================================================ */

const parseHash = () => {
  const h = (window.location.hash || '').replace(/^#\/?/, '');
  if (!h) return { type: 'home' };
  const parts = h.split('/').filter(Boolean).map(decodeURIComponent);
  const [type, ...rest] = parts;
  return { type, id: rest.join('/'), parts };
};

const useRoute = () => {
  const [route, setRoute] = React.useState(parseHash());
  React.useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  const go = (path) => { window.location.hash = path; };
  return [route, go];
};

const navTo = (path) => { window.location.hash = path; };

// Breadcrumb — top of every detail page
const Breadcrumb = ({ items, onHome }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
    fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24,
  }}>
    <button onClick={onHome} style={{
      color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 4,
    }}>
      <Icon name="home" size={13}/>
    </button>
    {items.map((it, i) => (
      <React.Fragment key={i}>
        <Icon name="chev-r" size={12} style={{ opacity: 0.5 }}/>
        {i === items.length - 1 ? (
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{it.label}</span>
        ) : (
          <button onClick={it.onClick} style={{ color: 'var(--text-tertiary)' }}>{it.label}</button>
        )}
      </React.Fragment>
    ))}
  </div>
);

// Back button
const BackBar = ({ label, onBack }) => (
  <button onClick={onBack} style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontSize: 13, color: 'var(--text-tertiary)', fontWeight: 600,
    padding: '6px 10px 6px 6px', borderRadius: 999, marginBottom: 12,
  }}
    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-on-slot)'}
    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
  >
    <Icon name="arrow-l" size={14}/> {label}
  </button>
);

Object.assign(window, { useRoute, navTo, Breadcrumb, BackBar });
