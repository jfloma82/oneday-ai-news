/* ============================================================
   Layout C — Daily Paper (bold, two-column magazine style)
   ============================================================ */

const LayoutC = ({ t, lang, cardStyle }) => {
  const hero = HERO[lang];
  const [tabIdx, setTabIdx] = useState(0);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 24px 80px' }}>
      {/* Masthead */}
      <div style={{
        borderTop: '2px solid var(--line-default)',
        borderBottom: '1px solid var(--line-divider-16)',
        padding: '20px 0',
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        marginBottom: 32,
      }}>
        <div>
          <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1 }}>
            {lang === 'ko' ? '오늘의 하루' : 'The Daily'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 6 }}>{hero.date}  ·  Vol. 214  ·  사내 편집팀</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12, color: 'var(--text-tertiary)' }}>
          <span>🌤  17°C</span>
          <span>·</span>
          <span>{lang === 'ko' ? '서울 판교' : 'Pangyo, Seoul'}</span>
          <span>·</span>
          <span>{t.people_now(1247)}</span>
        </div>
      </div>

      {/* Masthead tabs */}
      <div style={{ marginBottom: 28 }}>
        <div className="seg-tabs">
          {t.tabs.map((tab, i) => (
            <button key={tab} className={`seg-tab ${i === tabIdx ? 'is-active' : ''}`} onClick={() => setTabIdx(i)}>{tab}</button>
          ))}
        </div>
      </div>

      {/* Two-column: big story left, rail right */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 40, marginBottom: 56 }}>
        {/* Lead story */}
        <article>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <span className="badge badge--new">{hero.tag}</span>
            <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{hero.author}</span>
          </div>
          <h1 style={{ margin: '0 0 16px', fontSize: 52, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05 }}>{hero.title}</h1>
          <p style={{ margin: '0 0 20px', fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.55, letterSpacing: '-0.01em' }}>{hero.body}</p>
          <Thumb w="100%" h={380} label="lead · 1600×900" radius={16} accent="blue" img={hero.img}/>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-tertiary)', fontSize: 13 }}>
              <div className="avatar avatar--sm" style={{ background: 'var(--bg-blue-alpha-16)', color: 'var(--text-blue)' }}>S</div>
              {hero.author}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn--secondary btn--sm"><Icon name="bookmark" size={14}/></button>
              <button className="btn btn--secondary btn--sm"><Icon name="share" size={14}/></button>
              <button className="btn btn--primary btn--sm">{t.read} <Icon name="arrow-r" size={14}/></button>
            </div>
          </div>
        </article>

        {/* Right rail */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 24, borderLeft: '1px solid var(--line-divider-16)', paddingLeft: 32 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.15em', color: 'var(--text-quaternary)', marginBottom: 12, textTransform: 'uppercase' }}>
              {t.ai_minutes}
            </div>
            {BRIEF[lang].map((it, i) => (
              <div key={it.k} style={{ padding: '14px 0', borderBottom: i < BRIEF[lang].length - 1 ? '1px solid var(--line-divider-8)' : 'none' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-red)', marginBottom: 4, letterSpacing: '0.05em' }}>{it.tag.toUpperCase()} · {it.ago}</div>
                <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.35 }}>{it.title}</div>
              </div>
            ))}
          </div>

          <div style={{ padding: 20, background: 'var(--bg-btn-bluegrey)', color: 'var(--text-reverse)', borderRadius: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.15em', opacity: 0.6, marginBottom: 10, textTransform: 'uppercase' }}>
              {lang === 'ko' ? '편집장 한마디' : "Editor's Note"}
            </div>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, fontWeight: 500 }}>
              {lang === 'ko'
                ? '“도구는 매주 바뀝니다. 하지만 좋은 질문을 던지는 법은 매주 바뀌지 않습니다.”'
                : '"Tools change every week. The art of asking a good question does not."'}
            </p>
            <div style={{ fontSize: 12, marginTop: 12, opacity: 0.6 }}>— 이수민 · Editor-in-chief</div>
          </div>
        </aside>
      </div>

      {/* Section rule */}
      <div style={{ borderTop: '1px solid var(--line-divider-16)', paddingTop: 28, marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em' }}>{t.playground}</div>
          <div style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{t.playground_sub}</div>
          <div style={{ flex: 1 }}/>
          <button className="btn btn--ghost btn--sm" onClick={() => navTo('/lab')}>{t.view_all} <Icon name="chev-r" size={14}/></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {TOOLS[lang].map(to => <ToolCard key={to.name} tool={to} t={t} cardStyle={cardStyle}/>)}
        </div>
      </div>

      {/* Design section */}
      <div style={{ borderTop: '1px solid var(--line-divider-16)', paddingTop: 28, marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em' }}>{t.design_rss}</div>
          <div style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{t.design_rss_sub}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 24 }}>
          {/* Large first */}
          <div>
            <Thumb h={260} radius={12} accent="purple" label="design ref · 900×520" img={REFS[lang][0].img}/>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>{REFS[lang][0].tag.toUpperCase()} · {REFS[lang][0].src}</div>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.01em', lineHeight: 1.25, marginBottom: 10 }}>{REFS[lang][0].title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{t.min_read(5)} · <Icon name="heart" size={12}/> {REFS[lang][0].likes}</div>
            </div>
          </div>
          {/* Second column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {REFS[lang].slice(1, 3).map(r => (
              <div key={r.title}>
                <Thumb h={100} radius={8} img={r.img}/>
                <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-tertiary)' }}>{r.tag.toUpperCase()} · {r.src}</div>
                <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.35, marginTop: 4 }}>{r.title}</div>
              </div>
            ))}
          </div>
          {/* Third - text list */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.15em', color: 'var(--text-quaternary)', marginBottom: 14, textTransform: 'uppercase' }}>
              {t.trending}
            </div>
            {TRENDS[lang].map((r, i) => <TrendRow key={r.k} r={r} idx={i}/>)}
          </div>
        </div>
      </div>

      {/* Events strip */}
      <div style={{ borderTop: '1px solid var(--line-divider-16)', paddingTop: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em' }}>{t.talk}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {EVENTS[lang].map(e => (
            <div key={e.title} className="slot slot-pad" style={{ borderLeft: '3px solid var(--bg-purple-alpha-16)' }}>
              <div style={{ fontSize: 12, color: 'var(--text-purple)', fontWeight: 800, marginBottom: 8, letterSpacing: '0.03em' }}>{e.when}</div>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em', lineHeight: 1.35, marginBottom: 10 }}>{e.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{e.host} · {e.room}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { LayoutC });
