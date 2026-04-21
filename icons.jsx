/* ============================================================
   Icons — minimal stroke, 24×24, currentColor
   ============================================================ */

const Icon = ({ name, size = 20, style, className }) => {
  const S = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', style, className };
  switch (name) {
    case 'search':   return <svg {...S}><circle cx="10.5" cy="10.5" r="6.5"/><path d="M19 19l-4-4"/></svg>;
    case 'chev-r':   return <svg {...S}><path d="M10 6l6 6-6 6"/></svg>;
    case 'chev-l':   return <svg {...S}><path d="M14 6l-6 6 6 6"/></svg>;
    case 'chev-d':   return <svg {...S}><path d="M6 10l6 6 6-6"/></svg>;
    case 'chev-u':   return <svg {...S}><path d="M6 14l6-6 6 6"/></svg>;
    case 'plus':     return <svg {...S}><path d="M12 5v14M5 12h14"/></svg>;
    case 'close':    return <svg {...S}><path d="M6 6l12 12M18 6 6 18"/></svg>;
    case 'check':    return <svg {...S}><path d="M5 12l5 5L20 7"/></svg>;
    case 'info':     return <svg {...S}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>;
    case 'refresh':  return <svg {...S}><path d="M4 12a8 8 0 0 1 14-5.3L20 8M20 3v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 16M4 21v-5h5"/></svg>;
    case 'bell':     return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}><path d="M12 3a5 5 0 0 0-5 5v3.5L5.5 15a.8.8 0 0 0 .7 1.2h11.6a.8.8 0 0 0 .7-1.2L17 11.5V8a5 5 0 0 0-5-5zm-2 15a2 2 0 0 0 4 0h-4z"/></svg>;
    case 'bookmark': return <svg {...S}><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>;
    case 'sparkle':  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}><path d="M12 3l1.9 5.4L19.4 10 14 11.9 12 17.4 10.1 11.9 4.7 10l5.4-1.9L12 3zM19 3v2.5M20.2 4.2h-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
    case 'play':     return <svg {...S} fill="currentColor" stroke="none"><path d="M6 4l14 8-14 8V4z"/></svg>;
    case 'heart':    return <svg {...S}><path d="M12 20S4 15 4 9.5a4.5 4.5 0 0 1 8-2.9 4.5 4.5 0 0 1 8 2.9C20 15 12 20 12 20z"/></svg>;
    case 'comment':  return <svg {...S}><path d="M21 12a8 8 0 0 1-11.6 7.2L4 21l1.8-5.4A8 8 0 1 1 21 12z"/></svg>;
    case 'share':    return <svg {...S}><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v14"/></svg>;
    case 'send':     return <svg {...S}><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>;
    case 'image':    return <svg {...S}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5L6 20"/></svg>;
    case 'grid':     return <svg {...S}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
    case 'list':     return <svg {...S}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
    case 'more':     return <svg {...S}><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/></svg>;
    case 'dots-v':   return <svg {...S}><circle cx="12" cy="5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>;
    case 'user':     return <svg {...S}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>;
    case 'home':     return <svg {...S}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>;
    case 'compass':  return <svg {...S}><circle cx="12" cy="12" r="9"/><path d="M16 8l-2 6-6 2 2-6 6-2z"/></svg>;
    case 'lab':      return <svg {...S}><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/></svg>;
    case 'rss':      return <svg {...S}><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.5" fill="currentColor"/></svg>;
    case 'fire':     return <svg {...S}><path d="M12 3c3 3 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3-1-3 0-6 1-9z"/></svg>;
    case 'bolt':     return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>;
    case 'tri-up':   return <svg width={size} height={size} viewBox="0 0 12 12" fill="currentColor" style={style}><path d="M6 2.5l4.2 6.5H1.8z"/></svg>;
    case 'tri-down': return <svg width={size} height={size} viewBox="0 0 12 12" fill="currentColor" style={style}><path d="M6 9.5l-4.2-6.5h8.4z"/></svg>;
    case 'tri-flat': return <svg width={size} height={size} viewBox="0 0 12 12" fill="currentColor" style={style}><rect x="2" y="5.25" width="8" height="1.5" rx="0.75"/></svg>;
    case 'cal':      return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}><path d="M8 2a1 1 0 0 0-1 1v1H5a2 2 0 0 0-2 2v3h18V6a2 2 0 0 0-2-2h-2V3a1 1 0 1 0-2 0v1H9V3a1 1 0 0 0-1-1zM3 11v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8H3z"/></svg>;
    case 'clock':    return <svg {...S}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'cpu':      return <svg {...S}><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>;
    case 'code':     return <svg {...S}><path d="M9 18l-6-6 6-6M15 6l6 6-6 6"/></svg>;
    case 'palette':  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}><path d="M12 3a9 9 0 0 0-.5 18c.9 0 1.6-.5 1.8-1.3.2-.7-.2-1.3-.5-1.8-.3-.5-.2-1 .2-1.3.3-.3.7-.3 1.1-.3h2.4a4.5 4.5 0 0 0 4.5-4.5C21 7.5 16.9 3 12 3zM7 12a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm2.5-4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm5 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm2.5 4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z"/></svg>;
    case 'figma':    return <svg {...S}><path d="M8 2h8v6H8a3 3 0 1 1 0-6zM16 2v6a3 3 0 1 1 0 6 3 3 0 1 1 0-6M8 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6M8 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6"/></svg>;
    case 'filter':   return <svg {...S}><path d="M3 5h18l-7 9v6l-4-2v-4L3 5z"/></svg>;
    case 'pin':      return <svg {...S}><path d="M12 2l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1 3-6z"/></svg>;
    case 'eye':      return <svg {...S}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>;
    case 'trend':    return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={style}><path d="M20 6h-5a1 1 0 0 0-.7 1.7l1.5 1.5-3.3 3.3-3-3a1 1 0 0 0-1.4 0l-4.8 4.8a1 1 0 1 0 1.4 1.4L8.8 11.4l3 3a1 1 0 0 0 1.4 0L17.2 10.6l1.5 1.5a1 1 0 0 0 1.7-.7V7a1 1 0 0 0-.4-1z"/></svg>;
    case 'globe':    return <svg {...S}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/></svg>;
    case 'sun':      return <svg {...S}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>;
    case 'moon':     return <svg {...S}><path d="M21 13a9 9 0 1 1-9.9-9.9A7 7 0 0 0 21 13z"/></svg>;
    case 'settings': return <svg {...S}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>;
    case 'chat':     return <svg {...S}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"/></svg>;
    case 'arrow-r':  return <svg {...S}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'arrow-l':  return <svg {...S}><path d="M19 12H5M11 6l-6 6 6 6"/></svg>;
    case 'copy':     return <svg {...S}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>;
    case 'link':     return <svg {...S}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 1 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 1 0 5.7 5.7l1-1"/></svg>;
    case 'edit':     return <svg {...S}><path d="M11 4H4v16h16v-7"/><path d="M18 2l4 4-10 10H8v-4L18 2z"/></svg>;
    case 'arrow-ur': return <svg {...S}><path d="M7 17L17 7M9 7h8v8"/></svg>;
    case 'tag':      return <svg {...S}><path d="M20 12l-8 8-9-9V3h8l9 9z"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/></svg>;
    case 'doc':      return <svg {...S}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>;
    case 'video':    return <svg {...S}><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>;
    case 'external': return <svg {...S}><path d="M14 4h6v6M20 4L10 14M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/></svg>;
    case 'zap':      return <svg {...S}><path d="M13 2L3 14h7l-1 8 11-14h-7l1-6z"/></svg>;
    case 'brain':    return <svg {...S}><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-3 3c0 1 .5 2 1 2.5-.5.5-1 1.5-1 2.5a3 3 0 0 0 3 3 3 3 0 0 0 3 3V3zM15 3a3 3 0 0 1 3 3 3 3 0 0 1 3 3c0 1-.5 2-1 2.5.5.5 1 1.5 1 2.5a3 3 0 0 1-3 3 3 3 0 0 1-3 3V3z"/></svg>;
    case 'layers':   return <svg {...S}><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/></svg>;
    case 'download': return <svg {...S}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>;
    case 'logo':     return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor"/><path d="M7 12.5l3 3 7-7" stroke="var(--bg-slot)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    default:         return <svg {...S}><circle cx="12" cy="12" r="8"/></svg>;
  }
};

Object.assign(window, { Icon });
