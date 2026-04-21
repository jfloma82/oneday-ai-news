/* ============================================================
   Layout B — Dashboard / Modular (energetic, 12-column grid)
   ============================================================ */

const LayoutB = ({ t, lang, cardStyle }) => {
  const hero = HERO[lang];
  const [chipIdx, setChipIdx] = useState(0);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 24px 80px' }}>
      {/* Greeting + chips */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24, gap: 20, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>{t.greet('수민')}</div>
          <div style={{ color: 'var(--text-tertiary)', fontSize: 14, marginTop: 4 }}>{hero.date} · {t.greetSub}</div>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {t.chips.slice(0, 6).map((c, i) => (
            <button key={c} className={`chip ${i === chipIdx ? 'chip--active' : ''}`} onClick={() => setChipIdx(i)}>{c}</button>
          ))}
        </div>
      </div>

      {/* 12-col dashboard grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
        {/* Hero — large, 8 cols */}
        <div style={{ gridColumn: 'span 8' }}>
          <div className="slot" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column', gap: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 100% 0%, var(--bg-blue-alpha-16), transparent 60%)', pointerEvents: 'none' }}/>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge--new">{hero.tag}</span>
              <span style={{ color: 'var(--text-tertiary)', fontSize: 13 }}>{hero.author}</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <span style={{ color: 'var(--text-blue)', fontSize: 13, fontWeight: 600 }}>{t.people_now(hero.readers)}</span>
            </div>
            <h2 style={{ position: 'relative', margin: 0, fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{hero.title}</h2>
            <p style={{ position: 'relative', margin: 0, color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.55 }}>{hero.body}</p>
            <Thumb w="100%" h={200} label="hero · 1600×900" radius={12} accent="blue" img={hero.img}/>
            <div style={{ position: 'relative', display: 'flex', gap: 8, marginTop: 'auto' }}>
              <button className="btn btn--primary">{t.read} <Icon name="arrow-r" size={14}/></button>
              <button className="btn btn--secondary"><Icon name="bookmark" size={14}/> {t.bookmark}</button>
            </div>
          </div>
        </div>

        {/* Brief stack — 4 cols */}
        <div style={{ gridColumn: 'span 4' }}>
          <div className="slot slot-pad" style={{ height: '100%' }}>
            <SectionHead icon="bolt" title={t.ai_minutes}/>
            {BRIEF[lang].map(it => <BriefRow key={it.k} item={it} t={t}/>)}
          </div>
        </div>

        {/* Big tool card feature — 5 cols */}
        <div style={{ gridColumn: 'span 5' }}>
          <div className="slot" style={{ padding: 24, height: '100%',
            background: 'linear-gradient(135deg, var(--bg-purple-alpha-16), var(--bg-blue-alpha-8))',
            border: '1px solid var(--line-divider-8)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span className="badge badge--ai">FEATURED</span>
              <span style={{ fontSize: 12, color: 'var(--text-purple)', fontWeight: 700 }}>{t.playground}</span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 8 }}>{TOOLS[lang][0].name}</div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.55 }}>{TOOLS[lang][0].desc}</div>
            <Thumb h={140} label="demo · 800×320" radius={12} accent="purple"/>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>이번 주 128명 실행</div>
              <button className="btn btn--primary">{t.try_now} <Icon name="arrow-r" size={14}/></button>
            </div>
          </div>
        </div>

        {/* Tools grid — 7 cols */}
        <div style={{ gridColumn: 'span 7' }}>
          <SectionHead icon="sparkle" title={t.playground} sub={t.playground_sub}/>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {TOOLS[lang].slice(1, 5).map(to => <ToolCard key={to.name} tool={to} t={t} cardStyle={cardStyle}/>)}
          </div>
        </div>

        {/* Trending — 4 cols */}
        <div style={{ gridColumn: 'span 4' }}>
          <div className="slot slot-pad" style={{ height: '100%' }}>
            <SectionHead icon="trend" title={t.trending}/>
            {TRENDS[lang].map((r, i) => <TrendRow key={r.k} r={r} idx={i}/>)}
          </div>
        </div>

        {/* Design refs — 8 cols */}
        <div style={{ gridColumn: 'span 8' }}>
          <SectionHead icon="palette" title={t.design_rss} sub={t.design_rss_sub}/>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {REFS[lang].map(r => (
              <div key={r.title} className="slot" style={{ padding: 14, display: 'grid', gridTemplateColumns: '100px 1fr', gap: 14, alignItems: 'center' }}>
                <Thumb h={80} radius={10} img={r.img}/>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 4 }}>{r.tag} · {r.src}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.35, marginBottom: 6 }}>{r.title}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-quaternary)', fontSize: 12 }}>
                    <Icon name="heart" size={12}/> {r.likes}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* People — 6 cols */}
        <div style={{ gridColumn: 'span 6' }}>
          <div className="slot slot-pad">
            <SectionHead icon="user" title={t.people}/>
            {PEOPLE[lang].map(p => <PeopleRow key={p.who} p={p}/>)}
          </div>
        </div>

        {/* Events — 6 cols */}
        <div style={{ gridColumn: 'span 6' }}>
          <div className="slot slot-pad">
            <SectionHead icon="cal" title={t.talk}/>
            {EVENTS[lang].map((e, i) => <EventRow key={e.title} e={e} idx={i}/>)}
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { LayoutB });
