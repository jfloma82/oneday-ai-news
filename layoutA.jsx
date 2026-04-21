/* ============================================================
   Layout A — Feed (safe, editorial)
   Single column feed with side rail
   ============================================================ */

const LayoutA = ({ t, lang, cardStyle }) => {
  const [tabIdx, setTabIdx] = useState(0);
  const hero = HERO[lang];
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 24px 80px' }}>
      {/* Tabs */}
      <div style={{ marginBottom: 24 }}>
        <div className="seg-tabs">
          {t.tabs.map((tab, i) => (
            <button key={tab} className={`seg-tab ${i === tabIdx ? 'is-active' : ''}`} onClick={() => setTabIdx(i)}>{tab}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: 32 }}>
        {/* Main column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <HeroCard t={t} h={hero}/>

          <section>
            <SectionHead icon="bolt" title={t.ai_minutes} sub={t.ai_minutes_sub}
              right={<button className="btn btn--ghost btn--sm" onClick={() => navTo('/briefs')}>{t.view_all} <Icon name="chev-r" size={14}/></button>}/>
            <div className="slot slot-pad">
              {BRIEF[lang].map(it => <BriefRow key={it.k} item={it} t={t}/>)}
            </div>
          </section>

          <section>
            <SectionHead icon="palette" title={t.design_rss} sub={t.design_rss_sub}
              right={<button className="btn btn--ghost btn--sm" onClick={() => navTo('/refs')}>{t.view_all} <Icon name="chev-r" size={14}/></button>}/>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {REFS[lang].map(r => <RefCard key={r.title} item={r} cardStyle={cardStyle}/>)}
            </div>
          </section>

          <section>
            <SectionHead icon="sparkle" title={t.playground} sub={t.playground_sub}
              right={<button className="btn btn--ghost btn--sm" onClick={() => navTo('/lab')}>{t.view_all} <Icon name="chev-r" size={14}/></button>}/>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {TOOLS[lang].slice(0, 6).map(to => <ToolCard key={to.name} tool={to} t={t} cardStyle={cardStyle}/>)}
            </div>
          </section>
        </div>

        {/* Side rail */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 90, height: 'fit-content' }}>
          <div className="slot slot-pad">
            <SectionHead icon="trend" title={t.trending}/>
            {TRENDS[lang].map((r, i) => <TrendRow key={r.k} r={r} idx={i}/>)}
          </div>

          <div className="slot slot-pad">
            <SectionHead icon="cal" title={t.talk}/>
            {EVENTS[lang].map((e, i) => <EventRow key={e.title} e={e} idx={i}/>)}
          </div>

          <div className="slot slot-pad" style={{
            background: 'linear-gradient(135deg, var(--bg-blue-alpha-16), var(--bg-purple-alpha-16))',
            border: 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <Icon name="bell" size={20} style={{ color: 'var(--ic-primary)' }}/>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{t.notify_title}</div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>{t.notify_sub}</div>
            <button className="btn btn--primary" style={{ width: '100%' }}>{t.cta_subscribe}</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

Object.assign(window, { LayoutA });
