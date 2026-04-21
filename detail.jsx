/* ============================================================
   Detail pages — article, brief, ref, tool, event, topic, search
   ============================================================ */

const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM } = React;

/* ---------- Shared interactions ---------- */

// Bookmark button — persists to localStorage
const useBookmark = (id) => {
  const [on, setOn] = uS(() => {
    try { return JSON.parse(localStorage.getItem('haru-bm') || '{}')[id] || false; }
    catch { return false; }
  });
  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      const map = JSON.parse(localStorage.getItem('haru-bm') || '{}');
      if (next) map[id] = true; else delete map[id];
      localStorage.setItem('haru-bm', JSON.stringify(map));
    } catch {}
  };
  return [on, toggle];
};

const useSubscribe = (id) => {
  const [on, setOn] = uS(() => {
    try { return JSON.parse(localStorage.getItem('haru-sub') || '{}')[id] || false; }
    catch { return false; }
  });
  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      const map = JSON.parse(localStorage.getItem('haru-sub') || '{}');
      if (next) map[id] = true; else delete map[id];
      localStorage.setItem('haru-sub', JSON.stringify(map));
    } catch {}
  };
  return [on, toggle];
};

// Like button — DS-compliant replacement for emoji reactions
const LikeBar = ({ id, t, lang }) => {
  const key = `haru-like-${id}`;
  const [count, setCount] = uS(() => {
    try { return +JSON.parse(localStorage.getItem(key) || 'null') || ((id.length * 7) % 42 + 8); }
    catch { return 12; }
  });
  const [mine, setMine] = uS(() => {
    try { return localStorage.getItem(key + '-mine') === '1'; } catch { return false; }
  });
  const tap = () => {
    const next = !mine;
    const nextCount = count + (next ? 1 : -1);
    setMine(next); setCount(nextCount);
    localStorage.setItem(key, JSON.stringify(nextCount));
    localStorage.setItem(key + '-mine', next ? '1' : '0');
  };
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <button className={`btn ${mine ? 'btn--primary' : 'btn--secondary'} btn--sm`} onClick={tap}>
        <Icon name="heart" size={14}/> {mine ? (lang === 'ko' ? '좋아요' : 'Liked') : (lang === 'ko' ? '좋아요' : 'Like')}
        <span style={{ marginLeft: 2, fontVariantNumeric: 'tabular-nums' }}>{count}</span>
      </button>
    </div>
  );
};

// Keep old name for compatibility
const ReactionBar = LikeBar;

// Comment section
const Comments = ({ id, lang, t }) => {
  const key = `haru-cm-${id}`;
  const [list, setList] = uS(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved) return saved;
    } catch {}
    return SEED_COMMENTS[lang];
  });
  const [draft, setDraft] = uS('');
  const post = () => {
    if (!draft.trim()) return;
    const next = [{ who: lang === 'ko' ? '나' : 'Me', team: lang === 'ko' ? '디자인' : 'Design', text: draft.trim(), ago: t.just_now, react: [] }, ...list];
    setList(next);
    setDraft('');
    localStorage.setItem(key, JSON.stringify(next));
  };
  return (
    <div>
      <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name="comment" size={18}/> {t.comments} <span style={{ color: 'var(--text-quaternary)', fontWeight: 500 }}>{list.length}</span>
      </div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <div className="avatar" style={{ width: 36, height: 36, background: 'var(--bg-on-slot)' }}>나</div>
        <div style={{ flex: 1, display: 'flex', gap: 8 }}>
          <input value={draft} onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); post(); } }}
            placeholder={t.comment_ph} style={{
              flex: 1, border: '1px solid var(--line-divider-16)',
              borderRadius: 10, padding: '10px 14px', fontSize: 14, fontFamily: 'inherit',
              background: 'var(--bg-slot)', color: 'var(--text-primary)', outline: 'none',
            }}/>
          <button onClick={post} className="btn btn--primary btn--sm" disabled={!draft.trim()}>{t.comment_post}</button>
        </div>
      </div>
      <div>
        {list.map((c, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: '14px 0', borderTop: '1px solid var(--line-divider-8)' }}>
            <div className="avatar" style={{ width: 36, height: 36, background: 'var(--bg-on-slot)' }}>{c.who.slice(0,1)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>
                {c.who} <span style={{ color: 'var(--text-quaternary)', fontWeight: 500 }}>· {c.team}</span>
                <span style={{ color: 'var(--text-quaternary)', fontWeight: 500, marginLeft: 8, fontSize: 12 }}>{c.ago}</span>
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-primary)', marginTop: 4 }}>{c.text}</div>
              {c.react && c.react.length > 0 && (
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {c.react.map((r, j) => (
                    <span key={j} style={{
                      fontSize: 12, padding: '2px 8px', borderRadius: 999,
                      background: 'var(--bg-on-slot)',
                    }}>{r}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Detail page container — gray background, centered column
const DetailShell = ({ children, maxWidth = 840 }) => (
  <div style={{ maxWidth, margin: '0 auto', padding: '28px 24px 100px' }}>
    {children}
  </div>
);

/* ---------- Article detail (HERO or BRIEF expanded) ---------- */

const ArticleDetail = ({ articleId, lang, t, onBack, cardStyle }) => {
  const body = ARTICLE_BODIES[lang][articleId];
  // Try HERO or find in BRIEF
  const isHero = HERO[lang].id === articleId;
  const source = isHero ? HERO[lang] : BRIEF[lang].find(b => b.id === articleId);
  const [bm, toggleBm] = useBookmark(articleId);
  if (!source) return <DetailShell><div>Not found</div></DetailShell>;

  const title = source.title;
  const date = source.date || (source.ago || '');
  const tag  = source.tag;
  const author = source.author || 'AI 편집팀';
  const readMin = source.read || source.min || 3;

  return (
    <DetailShell maxWidth={760}>
      <Breadcrumb
        items={[
          { label: isHero ? t.crumb.today : t.crumb.brief, onClick: onBack },
          { label: title.length > 30 ? title.slice(0, 30) + '…' : title },
        ]}
        onHome={() => navTo('/')}/>

      <BackBar label={t.back} onBack={onBack}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        <span className="badge badge--new">{tag}</span>
        <span className="t-sub-14" style={{ color: 'var(--text-tertiary)' }}>{date}</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span className="t-sub-14" style={{ color: 'var(--text-tertiary)' }}>{author}</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span className="t-sub-14" style={{ color: 'var(--text-tertiary)' }}>{t.reading_time(readMin)}</span>
      </div>

      <h1 className="t-title-20" style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.3 }}>
        {title}
      </h1>

      <p className="t-body-16" style={{
        color: 'var(--text-secondary)',
        margin: '0 0 24px',
      }}>{body ? body.lead : (source.body || '')}</p>

      {isHero && source.img && <Thumb w="100%" h={320} radius={16} img={source.img}/>}

      <div style={{ margin: isHero ? '24px 0' : '4px 0' }}>
        {(body ? body.paragraphs : ['본문을 준비하고 있어요.']).map((p, i) => (
          <p key={i} className="t-body-16" style={{
            color: 'var(--text-primary)',
            margin: '0 0 16px',
          }}>{p}</p>
        ))}
      </div>

      {body && body.quote && (
        <div className="slot slot-pad" style={{ margin: '24px 0', background: 'var(--bg-on-slot)', border: 'none', boxShadow: 'none' }}>
          <div className="t-body-16-b" style={{ color: 'var(--text-primary)', marginBottom: 8 }}>{body.quote}</div>
          <div className="t-sub-14" style={{ color: 'var(--text-tertiary)' }}>— {body.quoteBy}</div>
        </div>
      )}

      {source.tags && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '28px 0' }}>
          {source.tags.map(tg => (
            <button key={tg} className="chip chip--tint" onClick={() => navTo('/topic/' + encodeURIComponent(tg.replace(/^#/, '')))}>
              {tg}
            </button>
          ))}
        </div>
      )}

      {/* Action bar */}
      <div style={{
        display: 'flex', gap: 10, padding: '18px 0',
        borderTop: '1px solid var(--line-divider-8)',
        borderBottom: '1px solid var(--line-divider-8)',
        margin: '28px 0',
      }}>
        <button className={`btn ${bm ? 'btn--primary' : 'btn--secondary'} btn--sm`} onClick={toggleBm}>
          <Icon name="bookmark" size={14}/> {bm ? (lang === 'ko' ? '담아둠' : 'Saved') : t.bookmark}
        </button>
        <button className="btn btn--secondary btn--sm" onClick={() => {
          navigator.clipboard?.writeText(window.location.href);
        }}>
          <Icon name="link" size={14}/> {lang === 'ko' ? '링크 복사' : 'Copy link'}
        </button>
        <button className="btn btn--secondary btn--sm">
          <Icon name="share" size={14}/> {lang === 'ko' ? '공유' : 'Share'}
        </button>
        <div style={{ flex: 1 }}/>
        <div style={{ fontSize: 13, color: 'var(--text-quaternary)', alignSelf: 'center' }}>
          <Icon name="eye" size={13}/> {(source.readers || 214)}
        </div>
      </div>

      {/* Like */}
      <div style={{ marginBottom: 24 }}>
        <ReactionBar id={articleId} t={t} lang={lang}/>
      </div>

      {/* Related */}
      <div style={{ margin: '40px 0 32px' }}>
        <SectionHead title={t.related} icon="layers"/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {REFS[lang].slice(0, 2).map(r => (
            <div key={r.id} onClick={() => navTo('/ref/' + r.id)} style={{ cursor: 'pointer' }}>
              <RefCard item={r} cardStyle={cardStyle}/>
            </div>
          ))}
        </div>
      </div>

      {/* Comments */}
      <Comments id={articleId} lang={lang} t={t}/>
    </DetailShell>
  );
};

/* ---------- Reference detail ---------- */

const RefDetail = ({ refId, lang, t, onBack }) => {
  const ref = REFS[lang].find(r => r.id === refId);
  const [bm, toggleBm] = useBookmark(refId);
  if (!ref) return <DetailShell><div>Not found</div></DetailShell>;
  const body = REF_BODIES[lang];
  return (
    <DetailShell maxWidth={760}>
      <Breadcrumb
        items={[
          { label: t.crumb.ref, onClick: () => navTo('/refs') },
          { label: ref.title.length > 24 ? ref.title.slice(0, 24) + '…' : ref.title },
        ]}
        onHome={() => navTo('/')}/>
      <BackBar label={t.back} onBack={onBack}/>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span className="badge badge--beta">{ref.tag}</span>
        <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{ref.src}</span>
        <span style={{ opacity: 0.4 }}>·</span>
        <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}><Icon name="heart" size={12}/> {ref.likes}</span>
      </div>

      <h1 className="t-title-20" style={{ margin: '0 0 16px' }}>{ref.title}</h1>
      <Thumb w="100%" h={360} radius={14} img={ref.img}/>

      <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--text-secondary)', margin: '28px 0' }}>
        {body.summary(ref)}
      </p>

      <div style={{ padding: 20, background: 'var(--bg-on-slot)', borderRadius: 12, marginBottom: 28 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 10 }}>
          {lang === 'ko' ? '에디터의 메모' : "Editor's note"}
        </div>
        {body.notes(ref).map((n, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, fontSize: 15, lineHeight: 1.6, marginBottom: 8 }}>
            <span style={{ color: 'var(--text-blue)' }}>—</span>
            <span>{n}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, margin: '28px 0' }}>
        <a href="#" target="_blank" className="btn btn--primary btn--sm" onClick={e => e.preventDefault()}>
          <Icon name="external" size={14}/> {lang === 'ko' ? '원문 보기' : 'View source'}
        </a>
        <button className={`btn ${bm ? 'btn--primary' : 'btn--secondary'} btn--sm`} onClick={toggleBm}>
          <Icon name="bookmark" size={14}/> {bm ? (lang === 'ko' ? '담아둠' : 'Saved') : t.bookmark}
        </button>
      </div>

      <ReactionBar id={refId} t={t} lang={lang}/>
      <div style={{ height: 32 }}/>
      <Comments id={refId} lang={lang} t={t}/>
    </DetailShell>
  );
};

/* ---------- Tool runner ---------- */

const ToolDetail = ({ toolId, lang, t, onBack }) => {
  const tool = TOOLS[lang].find(x => x.id === toolId);
  const cfg = TOOL_CONFIGS[lang][toolId] || {
    inputLabel: lang === 'ko' ? '입력' : 'Input',
    inputPh: t.run_input_ph,
    placeholder: t.run_input_ph,
    systemPrompt: lang === 'ko' ? '사용자의 요청에 친절하고 간결하게 한국어로 답변하세요.' : 'Reply concisely and helpfully.',
    samples: [],
  };
  const [sub, toggleSub] = useSubscribe(toolId);
  const [input, setInput] = uS('');
  const [running, setRunning] = uS(false);
  const [result, setResult] = uS('');
  const [copied, setCopied] = uS(false);
  const [err, setErr] = uS('');

  if (!tool) return <DetailShell><div>Not found</div></DetailShell>;

  const run = async () => {
    if (!input.trim()) return;
    setRunning(true); setResult(''); setErr('');
    try {
      const messages = [
        { role: 'user', content: `${cfg.systemPrompt}\n\n---\n\n${input}` },
      ];
      const out = await window.claude.complete({ messages });
      setResult(out);
    } catch (e) {
      setErr(String(e.message || e));
    } finally {
      setRunning(false);
    }
  };

  const copy = () => {
    navigator.clipboard?.writeText(result);
    setCopied(true); setTimeout(() => setCopied(false), 1400);
  };

  return (
    <DetailShell maxWidth={960}>
      <Breadcrumb
        items={[
          { label: t.crumb.lab, onClick: () => navTo('/lab') },
          { label: tool.name },
        ]}
        onHome={() => navTo('/')}/>
      <BackBar label={t.back} onBack={onBack}/>

      {/* Header */}
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginBottom: 28 }}>
        <div className="icon-round tint-blue" style={{ width: 64, height: 64, flexShrink: 0 }}>
          <Icon name={tool.icon} size={28}/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <h1 className="t-title-20" style={{ margin: 0 }}>{tool.name}</h1>
            {tool.status && <span className={`badge ${tool.status === 'NEW' ? 'badge--new' : 'badge--beta'}`}>{tool.status}</span>}
          </div>
          <div style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 10 }}>{tool.desc}</div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-quaternary)' }}>
            <span><Icon name="user" size={12}/> {tool.users}</span>
            <span><Icon name="tag" size={12}/> {tool.tag}</span>
          </div>
        </div>
        <button className={`btn ${sub ? 'btn--primary' : 'btn--secondary'} btn--sm`} onClick={toggleSub}>
          {sub ? (lang === 'ko' ? '내 스택에 추가됨' : 'Added') : (lang === 'ko' ? '내 스택에 추가' : 'Add to stack')}
        </button>
      </div>

      {/* Split: input | result */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        <div className="slot slot-pad" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 10 }}>{cfg.inputLabel}</div>
          <textarea
            value={input} onChange={e => setInput(e.target.value)}
            placeholder={cfg.placeholder || cfg.inputPh}
            style={{
              flex: 1, minHeight: 260, resize: 'vertical',
              border: '1px solid var(--line-divider-16)', borderRadius: 10,
              padding: 14, fontSize: 14, lineHeight: 1.55, fontFamily: 'inherit',
              background: 'var(--bg-surface)', color: 'var(--text-primary)', outline: 'none',
            }}/>
          {cfg.samples && cfg.samples.length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: 11, color: 'var(--text-quaternary)', marginBottom: 6 }}>
                {lang === 'ko' ? '샘플' : 'Samples'}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {cfg.samples.map((s, i) => (
                  <button key={i} onClick={() => setInput(s)} className="chip chip--tint" style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {s.slice(0, 30)}…
                  </button>
                ))}
              </div>
            </div>
          )}
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button className="btn btn--primary" style={{ flex: 1 }} disabled={running || !input.trim()} onClick={run}>
              {running ? <><Icon name="refresh" size={14}/> {t.run_running}</> : <><Icon name="sparkle" size={14}/> {t.run_run}</>}
            </button>
            <button className="btn btn--secondary btn--sm" onClick={() => { setInput(''); setResult(''); }}>
              <Icon name="refresh" size={14}/>
            </button>
          </div>
        </div>

        <div className="slot slot-pad" style={{ display: 'flex', flexDirection: 'column', minHeight: 400, background: 'var(--bg-on-slot)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-tertiary)' }}>{t.run_result}</div>
            {result && (
              <button className="btn btn--ghost btn--sm" onClick={copy} style={{ height: 28 }}>
                <Icon name="copy" size={12}/> {copied ? t.run_copied : t.run_copy}
              </button>
            )}
          </div>
          <div style={{ flex: 1, fontSize: 14, lineHeight: 1.65, color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
            {running && (
              <div style={{ color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="sparkle" size={14}/> {t.run_running}
              </div>
            )}
            {err && <div style={{ color: 'var(--text-red)' }}>Error: {err}</div>}
            {!running && !err && !result && (
              <div style={{ color: 'var(--text-quaternary)', fontSize: 13 }}>
                {lang === 'ko' ? '왼쪽에 입력하고 실행을 누르세요' : 'Enter on the left and hit run'}
              </div>
            )}
            {result}
          </div>
        </div>
      </div>

      <ReactionBar id={toolId} t={t} lang={lang}/>
      <div style={{ height: 32 }}/>
      <Comments id={toolId} lang={lang} t={t}/>
    </DetailShell>
  );
};

/* ---------- Event detail ---------- */

const EventDetail = ({ eventId, lang, t, onBack }) => {
  const e = EVENTS[lang].find(x => x.id === eventId);
  const body = EVENT_BODIES[lang][eventId];
  const [rsvp, setRsvp] = uS(() => {
    try { return JSON.parse(localStorage.getItem('haru-rsvp') || '{}')[eventId] || false; }
    catch { return false; }
  });
  const toggleRsvp = () => {
    const next = !rsvp;
    setRsvp(next);
    try {
      const m = JSON.parse(localStorage.getItem('haru-rsvp') || '{}');
      if (next) m[eventId] = true; else delete m[eventId];
      localStorage.setItem('haru-rsvp', JSON.stringify(m));
    } catch {}
  };
  if (!e || !body) return <DetailShell><div>Not found</div></DetailShell>;
  const attending = body.attending + (rsvp ? 1 : 0);

  return (
    <DetailShell maxWidth={820}>
      <Breadcrumb
        items={[
          { label: t.crumb.event, onClick: () => navTo('/events') },
          { label: e.title.length > 24 ? e.title.slice(0, 24) + '…' : e.title },
        ]}
        onHome={() => navTo('/')}/>
      <BackBar label={t.back} onBack={onBack}/>

      <div className="slot slot-pad" style={{ marginBottom: 20 }}>
        <div className="t-sub-14-b" style={{ color: 'var(--text-blue)', marginBottom: 8 }}>
          {e.when}
        </div>
        <h1 className="t-title-20" style={{ margin: '0 0 8px' }}>{e.title}</h1>
        <div className="t-sub-14" style={{ color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="user" size={13}/> {e.host}
          <span style={{ opacity: 0.4 }}>·</span>
          <Icon name="pin" size={13}/> {e.room}
        </div>
      </div>

      <p className="t-body-16" style={{ color: 'var(--text-secondary)', margin: '0 0 24px' }}>{body.abstract}</p>

      {/* RSVP bar — simplified, no progress bar */}
      <div className="slot slot-pad" style={{
        display: 'flex', gap: 12, alignItems: 'center', marginBottom: 24,
      }}>
        <div style={{ flex: 1 }}>
          <div className="t-sub-14-b">{t.attending(attending)}</div>
          <div className="t-badge-12" style={{ color: 'var(--text-tertiary)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
            {attending} / {body.capacity}
          </div>
        </div>
        <button className={`btn ${rsvp ? 'btn--primary' : 'btn--secondary'} btn--sm`} onClick={toggleRsvp}>
          {rsvp ? <><Icon name="check" size={14}/> {t.rsvp_done}</> : t.rsvp}
        </button>
        <button className="btn btn--ghost btn--sm">
          <Icon name="cal" size={14}/> {t.add_cal}
        </button>
      </div>

      {/* Agenda */}
      <SectionHead title={lang === 'ko' ? '아젠다' : 'Agenda'} icon="clock"/>
      <div className="slot slot-pad" style={{ marginBottom: 24 }}>
        {body.agenda.map((a, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '70px 1fr', gap: 16, padding: '12px 0',
            borderBottom: i === body.agenda.length - 1 ? 'none' : '1px solid var(--line-divider-8)',
          }}>
            <div className="t-sub-14-b" style={{ color: 'var(--text-blue)', fontVariantNumeric: 'tabular-nums' }}>{a.time}</div>
            <div className="t-sub-14-b">{a.label}</div>
          </div>
        ))}
      </div>

      {/* Speaker */}
      <SectionHead title={lang === 'ko' ? '스피커' : 'Speaker'} icon="user"/>
      <div className="slot slot-pad" style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <div className="avatar avatar--lg" style={{ background: 'var(--bg-on-slot)', color: 'var(--text-primary)' }}>
          {body.speaker.name.charAt(0)}
        </div>
        <div>
          <div className="t-body-16-b">{body.speaker.name}</div>
          <div className="t-sub-14" style={{ color: 'var(--text-tertiary)', marginBottom: 6 }}>{body.speaker.team}</div>
          <div className="t-sub-14" style={{ color: 'var(--text-secondary)' }}>{body.speaker.bio}</div>
        </div>
      </div>

      <ReactionBar id={eventId} t={t} lang={lang}/>
      <div style={{ height: 24 }}/>
      <Comments id={eventId} lang={lang} t={t}/>
    </DetailShell>
  );
};

/* ---------- List pages ---------- */

const BriefList = ({ lang, t, onBack }) => (
  <DetailShell maxWidth={800}>
    <Breadcrumb items={[{ label: t.crumb.brief }]} onHome={() => navTo('/')}/>
    <BackBar label={t.back} onBack={onBack}/>
    <h1 className="t-title-20" style={{ margin: '0 0 4px' }}>{t.ai_minutes}</h1>
    <div className="t-sub-14" style={{ color: 'var(--text-tertiary)', marginBottom: 20 }}>{t.ai_minutes_sub}</div>
    <div className="slot slot-pad">
      {BRIEF[lang].map(it => (
        <div key={it.id} onClick={() => navTo('/article/' + it.id)}>
          <BriefRow item={it} t={t}/>
        </div>
      ))}
    </div>
  </DetailShell>
);

const RefsList = ({ lang, t, onBack, cardStyle }) => (
  <DetailShell maxWidth={1120}>
    <Breadcrumb items={[{ label: t.crumb.ref }]} onHome={() => navTo('/')}/>
    <BackBar label={t.back} onBack={onBack}/>
    <h1 className="t-title-20" style={{ margin: '0 0 4px' }}>{t.design_rss}</h1>
    <div className="t-sub-14" style={{ color: 'var(--text-tertiary)', marginBottom: 20 }}>{t.design_rss_sub}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
      {REFS[lang].map(r => (
        <div key={r.id} onClick={() => navTo('/ref/' + r.id)} style={{ cursor: 'pointer' }}>
          <RefCard item={r} cardStyle={cardStyle}/>
        </div>
      ))}
    </div>
  </DetailShell>
);

const ToolsList = ({ lang, t, onBack, cardStyle }) => (
  <DetailShell maxWidth={1120}>
    <Breadcrumb items={[{ label: t.crumb.lab }]} onHome={() => navTo('/')}/>
    <BackBar label={t.back} onBack={onBack}/>
    <h1 className="t-title-20" style={{ margin: '0 0 4px' }}>{t.playground}</h1>
    <div className="t-sub-14" style={{ color: 'var(--text-tertiary)', marginBottom: 20 }}>{t.playground_sub}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
      {TOOLS[lang].map(to => (
        <div key={to.id} onClick={() => navTo('/tool/' + to.id)} style={{ cursor: 'pointer' }}>
          <ToolCard tool={to} t={t} cardStyle={cardStyle}/>
        </div>
      ))}
    </div>
  </DetailShell>
);

const EventsList = ({ lang, t, onBack }) => (
  <DetailShell maxWidth={800}>
    <Breadcrumb items={[{ label: t.crumb.event }]} onHome={() => navTo('/')}/>
    <BackBar label={t.back} onBack={onBack}/>
    <h1 className="t-title-20" style={{ margin: '0 0 4px' }}>{t.talk}</h1>
    <div style={{ height: 20 }}/>
    <div className="slot slot-pad">
      {EVENTS[lang].map((e, i) => (
        <div key={e.id} onClick={() => navTo('/event/' + e.id)} style={{ cursor: 'pointer' }}>
          <EventRow e={e} idx={i}/>
        </div>
      ))}
    </div>
  </DetailShell>
);

/* ---------- Topic page ---------- */

const TopicPage = ({ topic, lang, t, onBack, cardStyle }) => {
  // Filter briefs/refs that mention the topic
  const q = topic.toLowerCase().replace(/^#/, '');
  const matchesText = (s) => (s || '').toLowerCase().includes(q);
  const briefs = BRIEF[lang].filter(b => matchesText(b.title) || matchesText(b.tag));
  const refs   = REFS[lang].filter(r => matchesText(r.title) || matchesText(r.tag));

  return (
    <DetailShell maxWidth={960}>
      <Breadcrumb items={[{ label: t.crumb.keyword, onClick: onBack }, { label: '#' + topic }]} onHome={() => navTo('/')}/>
      <BackBar label={t.back} onBack={onBack}/>

      <div className="slot slot-pad" style={{ marginBottom: 24 }}>
        <div className="t-sub-14-b" style={{ color: 'var(--text-blue)', marginBottom: 6 }}>{t.crumb.keyword}</div>
        <h1 className="t-title-20" style={{ margin: 0 }}>#{topic}</h1>
        <div className="t-sub-14" style={{ color: 'var(--text-tertiary)', marginTop: 6 }}>
          {t.listed(briefs.length + refs.length)}
        </div>
      </div>

      {briefs.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <SectionHead title={t.ai_minutes} icon="bolt"/>
          <div className="slot slot-pad">
            {briefs.map(b => (
              <div key={b.id} onClick={() => navTo('/article/' + b.id)}>
                <BriefRow item={b} t={t}/>
              </div>
            ))}
          </div>
        </section>
      )}

      {refs.length > 0 && (
        <section>
          <SectionHead title={t.design_rss} icon="palette"/>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {refs.map(r => (
              <div key={r.id} onClick={() => navTo('/ref/' + r.id)} style={{ cursor: 'pointer' }}>
                <RefCard item={r} cardStyle={cardStyle}/>
              </div>
            ))}
          </div>
        </section>
      )}

      {briefs.length + refs.length === 0 && (
        <div style={{ textAlign: 'center', padding: 64, color: 'var(--text-tertiary)' }}>
          {t.empty_results}
        </div>
      )}
    </DetailShell>
  );
};

/* ---------- Search ---------- */

const SearchPage = ({ query, lang, t, onBack, cardStyle }) => {
  const q = (query || '').trim().toLowerCase();
  const m = (s) => (s || '').toLowerCase().includes(q);
  const briefs = q ? BRIEF[lang].filter(b => m(b.title) || m(b.tag)) : [];
  const refs   = q ? REFS[lang].filter(r => m(r.title) || m(r.tag) || m(r.src)) : [];
  const tools  = q ? TOOLS[lang].filter(to => m(to.name) || m(to.desc) || m(to.tag)) : [];
  const events = q ? EVENTS[lang].filter(e => m(e.title) || m(e.host)) : [];
  const total = briefs.length + refs.length + tools.length + events.length;

  return (
    <DetailShell maxWidth={1000}>
      <Breadcrumb items={[{ label: t.crumb.search }, { label: `"${query}"` }]} onHome={() => navTo('/')}/>
      <BackBar label={t.back} onBack={onBack}/>

      <h1 className="t-title-20" style={{ margin: '0 0 8px' }}>
        "{query}"
      </h1>
      <div style={{ color: 'var(--text-tertiary)', fontSize: 14, marginBottom: 28 }}>
        {t.listed(total)}
      </div>

      {total === 0 && (
        <div style={{ textAlign: 'center', padding: 64, color: 'var(--text-tertiary)' }}>{t.empty_results}</div>
      )}

      {briefs.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <SectionHead title={t.ai_minutes} icon="bolt"/>
          <div className="slot slot-pad">
            {briefs.map(b => <div key={b.id} onClick={() => navTo('/article/' + b.id)}><BriefRow item={b} t={t}/></div>)}
          </div>
        </section>
      )}

      {refs.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <SectionHead title={t.design_rss} icon="palette"/>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {refs.map(r => <div key={r.id} onClick={() => navTo('/ref/' + r.id)} style={{ cursor: 'pointer' }}><RefCard item={r} cardStyle={cardStyle}/></div>)}
          </div>
        </section>
      )}

      {tools.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <SectionHead title={t.playground} icon="sparkle"/>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {tools.map(to => <div key={to.id} onClick={() => navTo('/tool/' + to.id)} style={{ cursor: 'pointer' }}><ToolCard tool={to} t={t} cardStyle={cardStyle}/></div>)}
          </div>
        </section>
      )}

      {events.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <SectionHead title={t.talk} icon="cal"/>
          <div className="slot slot-pad">
            {events.map((e, i) => <div key={e.id} onClick={() => navTo('/event/' + e.id)} style={{ cursor: 'pointer' }}><EventRow e={e} idx={i}/></div>)}
          </div>
        </section>
      )}
    </DetailShell>
  );
};

Object.assign(window, {
  ArticleDetail, RefDetail, ToolDetail, EventDetail,
  BriefList, RefsList, ToolsList, EventsList,
  TopicPage, SearchPage, DetailShell,
});
