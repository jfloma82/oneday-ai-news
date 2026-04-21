/* ============================================================
   Shared pieces — Nav, Header, Footer, small parts
   ============================================================ */

const { useState, useEffect, useRef, useMemo } = React;

// Hero thumbnail — supports Unsplash url via `img`, falls back to striped placeholder
const Thumb = ({ w = '100%', h = 180, label, radius = 12, accent = 'neutral', img }) => {
  const grad = accent === 'blue'
    ? 'linear-gradient(135deg, rgba(91,146,254,0.18), rgba(91,146,254,0.04))'
    : accent === 'purple'
    ? 'linear-gradient(135deg, rgba(126,107,255,0.16), rgba(126,107,255,0.04))'
    : accent === 'red'
    ? 'linear-gradient(135deg, rgba(255,78,51,0.14), rgba(255,78,51,0.04))'
    : 'linear-gradient(135deg, rgba(0,0,0,0.06), rgba(0,0,0,0.02))';
  if (img) {
    // Build Unsplash source URL: img can be a keyword string or full URL
    const src = img.startsWith('http')
      ? img
      : `https://source.unsplash.com/${typeof h === 'number' ? Math.round(parseInt(w) > 0 ? w : 800) : 800}x${typeof h === 'number' ? h : 400}/?${encodeURIComponent(img)}`;
    return (
      <div style={{
        width: w, height: h, borderRadius: radius, overflow: 'hidden',
        background: grad, border: '1px solid var(--line-divider-8)', position: 'relative',
      }}>
        <img src={src} alt={label || ''} loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={e => { e.currentTarget.style.display = 'none'; }}/>
      </div>
    );
  }
  return (
    <div style={{
      width: w,
      height: h,
      borderRadius: radius,
      background: grad,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--line-divider-8)',
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
        <defs>
          <pattern id={`p-${label||'x'}-${radius}`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <line x1="0" y1="0" x2="0" y2="14" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#p-${label||'x'}-${radius})`}/>
      </svg>
      {label && (
        <div style={{
          position: 'relative',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: 11,
          color: 'var(--text-quaternary)',
          background: 'var(--bg-slot)',
          padding: '4px 8px',
          borderRadius: 4,
        }}>{label}</div>
      )}
    </div>
  );
};

// Top navigation — search + lang + theme only
const TopNav = ({ t, lang, theme, onToggleLang, onToggleTheme, searchValue, onSearchChange, onSearch }) => {
  const [q, setQ] = useState(searchValue || '');
  useEffect(() => setQ(searchValue || ''), [searchValue]);
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 20,
      background: 'color-mix(in oklab, var(--bg-surface) 85%, transparent)',
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      borderBottom: '1px solid var(--line-divider-8)',
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '14px 24px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => { window.location.hash = ''; }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em',
            color: 'var(--text-primary)', padding: '6px 4px',
          }}>
          <Icon name="logo" size={22}/> {t.brand}
        </button>

        <form onSubmit={e => { e.preventDefault(); onSearch && onSearch(q); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--bg-slot)',
            border: '1px solid var(--line-divider-8)',
            borderRadius: 999,
            padding: '8px 16px',
            flex: 1,
            maxWidth: 560,
            color: 'var(--text-tertiary)',
          }}>
          <Icon name="search" size={16}/>
          <input value={q} onChange={e => { setQ(e.target.value); onSearchChange && onSearchChange(e.target.value); }}
            placeholder={t.search_ph} style={{
            border: 'none', outline: 'none', background: 'transparent',
            flex: 1, fontSize: 14, color: 'var(--text-primary)', fontFamily: 'inherit',
          }}/>
          <span style={{
            fontSize: 11, color: 'var(--text-quaternary)',
            border: '1px solid var(--line-divider-16)',
            padding: '1px 5px', borderRadius: 4,
          }}>⌘K</span>
        </form>

        <div style={{ flex: 1 }}/>

        <button className="btn btn--ghost btn--sm" onClick={onToggleLang}
          style={{ height: 34, padding: '0 10px' }}>
          <Icon name="globe" size={15}/> {lang === 'ko' ? 'KO' : 'EN'}
        </button>
        <button className="btn btn--ghost btn--sm" onClick={onToggleTheme}
          style={{ height: 34, padding: '0 10px' }}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15}/>
        </button>
      </div>
    </header>
  );
};

// Section header
const SectionHead = ({ title, sub, right, icon }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16 }}>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>
        {icon && <Icon name={icon} size={18}/>}
        {title}
      </div>
      {sub && <div style={{ color: 'var(--text-tertiary)', fontSize: 13, marginTop: 4 }}>{sub}</div>}
    </div>
    {right}
  </div>
);

Object.assign(window, { Thumb, TopNav, SectionHead });
