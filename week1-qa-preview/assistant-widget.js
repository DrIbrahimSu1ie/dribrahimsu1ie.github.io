(() => {
  if (window !== window.top && new URLSearchParams(location.search).get('embed')==='1') return;

  const frameUrl = new URL("assistant.html?embed=1", document.currentScript.src).href;
  const style = document.createElement('style');
  style.textContent = `
    #portfolio-chat { position: fixed; right: max(14px, env(safe-area-inset-right)); bottom: max(14px, env(safe-area-inset-bottom)); z-index: 900; font: 15px/1.4 system-ui,sans-serif; }
    #portfolio-chat button { font: inherit; cursor: pointer; border: 1px solid #65d7f4; margin: 0; }
    #portfolio-chat-toggle { display: block; margin-inline-start: auto !important; padding: 10px 16px; border-radius: 24px; color: #081725; background: #65d7f4; font-weight: 700 !important; box-shadow: 0 4px 18px #0005; }
    #portfolio-chat-panel { position: absolute; bottom: calc(100% + 10px); right: 0; display: flex; flex-direction: column; width: min(400px, calc(100vw - 28px)); height: min(540px, calc(100dvh - 85px)); background: #0b1423; border: 1px solid #526e8b; border-radius: 14px; padding: 0; overflow: hidden; box-shadow: 0 12px 36px #0007; color: #edf5ff; }
    #portfolio-chat-panel[hidden] { display: none; }
    #portfolio-chat-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; background: #132238; border-bottom: 1px solid #526e8b; }
    #portfolio-chat-close { padding: 4px 10px; border-radius: 8px; background: #132238; color: #edf5ff; }
    #portfolio-chat iframe { flex: 1; min-height: 0; width: 100%; border: 0; }
    #portfolio-chat button:focus-visible { outline: 2px solid #edf5ff; outline-offset: 2px; }
  `;
  document.head.append(style);

  const widget = document.createElement('div');
  widget.id = 'portfolio-chat';
  widget.innerHTML = '<button type="button" id="portfolio-chat-toggle" aria-controls="portfolio-chat-panel" aria-expanded="false">Chat · اسأل المساعد</button><section id="portfolio-chat-panel" aria-labelledby="portfolio-chat-label" hidden><div id="portfolio-chat-bar"><strong id="portfolio-chat-label">Portfolio Assistant</strong><button type="button" id="portfolio-chat-close" aria-label="Close chat · إغلاق">×</button></div></section>';
  document.body.append(widget);
  window.portfolioLanguage?.apply(widget);

  const toggle = widget.querySelector('#portfolio-chat-toggle');
  const panel = widget.querySelector('#portfolio-chat-panel');
  const close = widget.querySelector('#portfolio-chat-close');
  // Preserve the question and answer when the panel is closed and reopened.
  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      if (!panel.querySelector('iframe')) {
        const frame = document.createElement('iframe');
        frame.title = 'Bilingual portfolio chat · محادثة المساعد';
        frame.src = frameUrl;
        panel.append(frame);
      }
      close.focus();
    } else {
      toggle.focus();
    }
  }
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  window.addEventListener('message', event => {
    if (event.origin === location.origin &&
        event.source === panel.querySelector('iframe')?.contentWindow &&
        event.data === 'portfolio-assistant-close') setOpen(false);
  });
})();
/* Apply the shared identity on the standalone dashboard and any older linked page. */
(() => {
  if (document.querySelector('script[data-owner-identity]') || document.getElementById('portfolio-owner-rights')) return;
  const script=document.createElement('script');script.dataset.ownerIdentity='1';script.src=new URL('site-identity.js?v=20261223-2', document.currentScript.src).href;document.head.append(script);
})();

/* Week 1 shared navigation on the dashboard, without changing its calculations. */
(() => {
  if (window !== window.top && new URLSearchParams(location.search).get('embed')==='1' || !location.pathname.endsWith('/dashboard.html')) return;
  const src = new URL('week1-navigation.js?v=1', document.currentScript.src).href;
  const script = document.createElement('script'); script.src = src; document.head.append(script);
})();
