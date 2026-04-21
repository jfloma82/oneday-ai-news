/* ============================================================
   Cards — reused across layouts
   ============================================================ */

// Hero card — today's pick
const HeroCard = ({ t, h, variant = 'feature' }) => {
  const goRead = () => navTo('/article/' + h.id);
  if (variant === 'feature') {
    return (
      <div className="slot" style={{ overflow: 'hidden', cursor: 'pointer' }} onClick={goRead}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 0 }}>
          <div style={{ padding: '32px 28px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge--new">{h.tag}</span>
              <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{h.date}</span>
              <span style={{ opacity: 0.35, color: 'var(--text-tertiary)' }}>·</span>
              <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{h.author}</span>
            </div>
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{h.title}</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.55 }}>{h.body}</p>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {h.tags.map(tg => <span key={tg} className="chip chip--tint">{tg}</span>)}
            </div>
            <div style={{ flex: 1 }}/>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 6 }}>
              <button className="btn btn--secondary btn--sm" onClick={e => e.stopPropagation()}><Icon name="bookmark" size={14}/> {t.bookmark}</button>
              <button className="btn btn--primary btn--sm" onClick={e => { e.stopPropagation(); goRead(); }}>{t.read} <Icon name="arrow-r" size={14}/></button>
            </div>
          </div>
          <div style={{ padding: 20 }}>
            <Thumb w="100%" h={340} label="editor pick · 1200×900" radius={12} accent="blue" img={h.img}/>
          </div>
        </div>
      </div>
    );
  }
  // compact
  return (
    <div className="slot slot-pad" style={{ cursor: 'pointer' }} onClick={goRead}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span className="badge badge--new">{h.tag}</span>
        <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{h.date}</span>
      </div>
      <h2 style={{ margin: '6px 0 10px', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{h.title}</h2>
      <Thumb w="100%" h={220} radius={12} accent="blue" img={h.img}/>
      <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.55, marginTop: 12 }}>{h.body}</p>
    </div>
  );
};

// Briefing row — numbered
const BriefRow = ({ item, t }) => (
  <a onClick={() => navTo('/article/' + item.id)} style={{
    display: 'grid', gridTemplateColumns: '36px 1fr auto', alignItems: 'center', gap: 14,
    padding: '14px 0', borderBottom: '1px solid var(--line-divider-8)', cursor: 'pointer',
  }}>
    <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-quaternary)', letterSpacing: '-0.03em', fontFamily: 'ui-monospace, monospace' }}>{item.k}</span>
    <div>
      <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.4 }}>{item.title}</div>
      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4, display: 'flex', gap: 8, alignItems: 'center' }}>
        <span className="badge badge--beta" style={{ padding: '1px 6px' }}>{item.tag}</span>
        <span>{t.min_read(item.min)}</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span>{item.ago}</span>
      </div>
    </div>
    <Icon name="arrow-r" size={16} style={{ color: 'var(--ic-tertiary)' }}/>
  </a>
);

// Reference card
const RefCard = ({ item, cardStyle = 'default' }) => (
  <div className="slot" style={{
    padding: cardStyle === 'minimal' ? 0 : 16,
    background: cardStyle === 'minimal' ? 'transparent' : 'var(--bg-slot)',
    boxShadow: cardStyle === 'minimal' ? 'none' : 'var(--shadow-contents)',
    border: cardStyle === 'minimal' ? 'none' : '1px solid var(--line-divider-4)',
    borderRadius: cardStyle === 'elevated' ? 20 : 16,
    cursor: 'pointer',
    transition: 'transform .15s ease',
  }}
    onClick={() => item.id && navTo('/ref/' + item.id)}
    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
  >
    <Thumb h={120} radius={cardStyle === 'minimal' ? 12 : 10} img={item.img}/>
    <div style={{ padding: cardStyle === 'minimal' ? '12px 2px 0' : '12px 0 2px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>
        <span className="badge badge--beta" style={{ padding: '1px 6px' }}>{item.tag}</span>
        <span>{item.src}</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.35, letterSpacing: '-0.01em', marginBottom: 10 }}>{item.title}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-quaternary)', fontSize: 12 }}>
        <Icon name="heart" size={13}/> {item.likes}
      </div>
    </div>
  </div>
);

// Tool card (playground)
const ToolCard = ({ tool, t, size = 'default', cardStyle = 'default' }) => {
  const isLg = size === 'large';
  const go = () => tool.id && navTo('/tool/' + tool.id);
  return (
    <div className="slot" style={{
      padding: isLg ? 24 : 18,
      display: 'flex', flexDirection: 'column', gap: 12,
      borderRadius: cardStyle === 'elevated' ? 20 : 16,
      boxShadow: cardStyle === 'elevated' ? 'var(--shadow-popup)' : 'var(--shadow-contents)',
      cursor: 'pointer',
    }} onClick={go}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div className="icon-round tint-blue" style={{ width: isLg ? 48 : 40, height: isLg ? 48 : 40 }}>
          <Icon name={tool.icon} size={isLg ? 22 : 18}/>
        </div>
        {tool.status && (
          <span className={`badge ${tool.status === 'NEW' ? 'badge--new' : 'badge--beta'}`}>{tool.status}</span>
        )}
      </div>
      <div>
        <div style={{ fontSize: isLg ? 17 : 15, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 4 }}>{tool.name}</div>
        <div style={{ fontSize: 13, color: 'var(--text-tertiary)', lineHeight: 1.45 }}>{tool.desc}</div>
      </div>
      <div style={{ flex: 1 }}/>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingTop: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-quaternary)', fontSize: 12 }}>
          <Icon name="user" size={12}/> {tool.users}
        </div>
        <button className="btn btn--primary btn--sm" onClick={e => { e.stopPropagation(); go(); }}>{t.try_now} <Icon name="arrow-r" size={12}/></button>
      </div>
    </div>
  );
};

// People reading
const PeopleRow = ({ p }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--line-divider-8)' }}>
    <div className="ring"><div className="avatar" style={{ background: 'var(--bg-slot)' }}>{p.who.slice(0,1)}</div></div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 13, fontWeight: 700 }}>{p.who} <span style={{ color: 'var(--text-quaternary)', fontWeight: 400, fontSize: 12 }}>· {p.team}</span></div>
      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{p.topic}</div>
    </div>
    <Icon name="arrow-ur" size={14} style={{ color: 'var(--ic-quaternary)' }}/>
  </div>
);

// Trend row
const TrendRow = ({ r, idx }) => {
  const up = r.chg > 0, down = r.chg < 0;
  const color = up ? 'var(--text-red)' : down ? 'var(--text-blue)' : 'var(--text-quaternary)';
  const iconName = up ? 'tri-up' : down ? 'tri-down' : 'tri-flat';
  return (
    <div onClick={() => navTo('/topic/' + encodeURIComponent(r.k))} style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', cursor: 'pointer',
    }}>
      <span style={{ width: 22, fontSize: 14, fontWeight: 700, color: idx < 3 ? 'var(--text-red)' : 'var(--text-quaternary)' }}>{idx + 1}</span>
      <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{r.k}</span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
        <Icon name={iconName} size={10}/>
        {Math.abs(r.chg)}
      </span>
    </div>
  );
};

// Event row
const AVATAR_TINTS = [
  { bg: 'var(--bg-purple-alpha-16)', fg: 'var(--text-purple)' },
  { bg: 'var(--bg-blue-alpha-16)',   fg: 'var(--text-blue)'   },
  { bg: 'var(--bg-red-alpha-16)',    fg: 'var(--text-red)'    },
  { bg: 'var(--bg-green-alpha-16)',  fg: 'var(--text-green)'  },
];
const EventRow = ({ e, idx = 0 }) => {
  const tint = AVATAR_TINTS[idx % AVATAR_TINTS.length];
  // First char of host — works for Korean names (성) and English names (first letter)
  const initial = (e.host || '').trim().charAt(0).toUpperCase();
  return (
    <div onClick={() => e.id && navTo('/event/' + e.id)} style={{
      display: 'grid', gridTemplateColumns: '56px 1fr', gap: 14, padding: '14px 0',
      borderBottom: '1px solid var(--line-divider-8)', cursor: 'pointer',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        background: tint.bg, color: tint.fg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em',
      }}>{initial}</div>
      <div>
        <div style={{ fontSize: 12, color: 'var(--text-purple)', fontWeight: 700, marginBottom: 4 }}>{e.when}</div>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 4, lineHeight: 1.4 }}>{e.title}</div>
        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{e.host} · {e.room}</div>
      </div>
    </div>
  );
};

Object.assign(window, { HeroCard, BriefRow, RefCard, ToolCard, PeopleRow, TrendRow, EventRow });
