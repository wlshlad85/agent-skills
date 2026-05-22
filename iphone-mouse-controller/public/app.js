(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const statusDot = $('dot');
  const statusText = $('statusText');
  const trackpad = $('trackpad');
  const leftBtn = $('leftBtn');
  const rightBtn = $('rightBtn');
  const midBtn = $('midBtn');
  const sendBtn = $('sendBtn');
  const textInput = $('textInput');
  const settings = $('settings');
  const settingsBtn = $('settingsBtn');
  const closeSettings = $('closeSettings');
  const sensSlider = $('sensitivity');
  const sensVal = $('sensVal');
  const scrollSlider = $('scrollSpeed');
  const scrollVal = $('scrollVal');
  const naturalScroll = $('naturalScroll');

  const prefs = loadPrefs();
  applyPrefs();

  function loadPrefs() {
    try {
      return Object.assign(
        { sensitivity: 1.6, scrollSpeed: 1.0, natural: true, scrollLock: false },
        JSON.parse(localStorage.getItem('mousePrefs') || '{}'),
      );
    } catch {
      return { sensitivity: 1.6, scrollSpeed: 1.0, natural: true, scrollLock: false };
    }
  }

  function savePrefs() {
    localStorage.setItem('mousePrefs', JSON.stringify(prefs));
  }

  function applyPrefs() {
    sensSlider.value = prefs.sensitivity;
    sensVal.textContent = `${(+prefs.sensitivity).toFixed(1)}×`;
    scrollSlider.value = prefs.scrollSpeed;
    scrollVal.textContent = `${(+prefs.scrollSpeed).toFixed(1)}×`;
    naturalScroll.checked = !!prefs.natural;
    midBtn.classList.toggle('active', !!prefs.scrollLock);
  }

  // ───────── WebSocket ─────────
  let ws = null;
  let connected = false;
  let queue = [];
  let reconnectTimer = null;

  function setStatus(text, isConnected) {
    statusText.textContent = text;
    statusDot.classList.toggle('connected', !!isConnected);
  }

  function connect() {
    clearTimeout(reconnectTimer);
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    ws = new WebSocket(`${proto}://${location.host}`);
    setStatus('Connecting…', false);

    ws.onopen = () => {
      connected = true;
      setStatus(`Connected · ${location.host}`, true);
      while (queue.length) ws.send(queue.shift());
    };

    ws.onclose = () => {
      connected = false;
      setStatus('Disconnected · retrying…', false);
      reconnectTimer = setTimeout(connect, 1000);
    };

    ws.onerror = () => {
      try { ws.close(); } catch {}
    };
  }

  function send(obj) {
    const data = JSON.stringify(obj);
    if (connected && ws.readyState === WebSocket.OPEN) {
      ws.send(data);
    } else {
      if (queue.length < 100) queue.push(data);
    }
  }

  connect();

  // Heartbeat to keep the socket alive on iOS lock-screen quirks
  setInterval(() => send({ type: 'ping' }), 15000);

  // ───────── Trackpad gestures ─────────
  const touches = new Map(); // identifier → { x, y, startX, startY, startT, moved }
  const TAP_TIME_MS = 220;
  const TAP_MOVE_PX = 8;
  const DOUBLE_TAP_MS = 280;

  let lastTapEnd = 0;
  let dragArmed = false;     // double-tap detected, waiting for second touch to start dragging
  let dragging = false;
  let scrollAccumX = 0;
  let scrollAccumY = 0;

  function avgPos(list) {
    let x = 0, y = 0;
    for (const t of list) { x += t.x; y += t.y; }
    return { x: x / list.length, y: y / list.length };
  }

  function onTouchStart(e) {
    e.preventDefault();
    const now = performance.now();

    for (const t of e.changedTouches) {
      touches.set(t.identifier, {
        x: t.clientX,
        y: t.clientY,
        startX: t.clientX,
        startY: t.clientY,
        startT: now,
        moved: false,
      });
    }

    trackpad.classList.add('touched', 'active');

    // Arm dragging if this is a quick second tap with one finger
    if (touches.size === 1 && now - lastTapEnd < DOUBLE_TAP_MS) {
      dragArmed = true;
      send({ type: 'dragStart' });
      dragging = true;
    }
  }

  function onTouchMove(e) {
    e.preventDefault();
    const now = performance.now();
    const list = [];

    for (const t of e.changedTouches) {
      const prev = touches.get(t.identifier);
      if (!prev) continue;
      const dx = t.clientX - prev.x;
      const dy = t.clientY - prev.y;
      prev.x = t.clientX;
      prev.y = t.clientY;
      if (Math.hypot(t.clientX - prev.startX, t.clientY - prev.startY) > TAP_MOVE_PX) {
        prev.moved = true;
      }
      list.push({ id: t.identifier, dx, dy });
    }

    if (touches.size === 1) {
      const m = list[0];
      if (!m) return;
      if (prefs.scrollLock) {
        accumulateScroll(m.dx, m.dy);
      } else {
        const sens = +prefs.sensitivity;
        send({ type: 'move', dx: Math.round(m.dx * sens), dy: Math.round(m.dy * sens) });
      }
    } else if (touches.size >= 2) {
      // Average the deltas across touches for stable two-finger scroll
      let dx = 0, dy = 0;
      for (const m of list) { dx += m.dx; dy += m.dy; }
      dx /= list.length;
      dy /= list.length;
      accumulateScroll(dx, dy);
    }
  }

  function accumulateScroll(dx, dy) {
    const speed = +prefs.scrollSpeed * 0.25;
    const dir = prefs.natural ? -1 : 1;
    scrollAccumX += dx * speed * dir * -1; // horizontal: invert so finger right = content right
    scrollAccumY += dy * speed * dir;
    const sx = Math.trunc(scrollAccumX);
    const sy = Math.trunc(scrollAccumY);
    if (sx !== 0 || sy !== 0) {
      send({ type: 'scroll', dx: sx, dy: sy });
      scrollAccumX -= sx;
      scrollAccumY -= sy;
    }
  }

  function onTouchEnd(e) {
    e.preventDefault();
    const now = performance.now();
    const wasTouches = touches.size;

    let endedTouches = [];
    for (const t of e.changedTouches) {
      const data = touches.get(t.identifier);
      if (data) {
        endedTouches.push(data);
        touches.delete(t.identifier);
      }
    }

    if (touches.size === 0) {
      trackpad.classList.remove('touched', 'active');

      if (dragging) {
        send({ type: 'dragEnd' });
        dragging = false;
        dragArmed = false;
        return;
      }

      // Detect tap (no movement, short duration)
      if (wasTouches === 1 && endedTouches.length === 1) {
        const t = endedTouches[0];
        if (!t.moved && now - t.startT < TAP_TIME_MS) {
          send({ type: 'click' });
          lastTapEnd = now;
        }
      } else if (wasTouches === 2 && endedTouches.length >= 1) {
        // Two-finger tap = right click if no movement
        const anyMoved = endedTouches.some((t) => t.moved);
        if (!anyMoved && endedTouches.every((t) => now - t.startT < TAP_TIME_MS)) {
          send({ type: 'rightClick' });
        }
      }
    }
  }

  function onTouchCancel(e) {
    for (const t of e.changedTouches) touches.delete(t.identifier);
    if (touches.size === 0) {
      trackpad.classList.remove('touched', 'active');
      if (dragging) {
        send({ type: 'dragEnd' });
        dragging = false;
        dragArmed = false;
      }
    }
  }

  trackpad.addEventListener('touchstart', onTouchStart, { passive: false });
  trackpad.addEventListener('touchmove', onTouchMove, { passive: false });
  trackpad.addEventListener('touchend', onTouchEnd, { passive: false });
  trackpad.addEventListener('touchcancel', onTouchCancel, { passive: false });

  // ───────── Buttons ─────────
  function bindClick(btn, action) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      send(action);
    });
  }
  bindClick(leftBtn, { type: 'click' });
  bindClick(rightBtn, { type: 'rightClick' });

  midBtn.addEventListener('click', (e) => {
    e.preventDefault();
    prefs.scrollLock = !prefs.scrollLock;
    midBtn.classList.toggle('active', prefs.scrollLock);
    midBtn.textContent = prefs.scrollLock ? 'Scroll On' : 'Scroll Lock';
    savePrefs();
  });

  // ───────── Keyboard ─────────
  function sendInput() {
    const text = textInput.value;
    if (!text) return;
    send({ type: 'type', text });
    textInput.value = '';
  }
  sendBtn.addEventListener('click', (e) => {
    e.preventDefault();
    sendInput();
  });
  textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendInput();
      send({ type: 'key', key: 'Return' });
    }
  });

  // ───────── Settings ─────────
  settingsBtn.addEventListener('click', () => settings.showModal());
  closeSettings.addEventListener('click', () => settings.close());

  sensSlider.addEventListener('input', () => {
    prefs.sensitivity = +sensSlider.value;
    sensVal.textContent = `${prefs.sensitivity.toFixed(1)}×`;
    savePrefs();
  });
  scrollSlider.addEventListener('input', () => {
    prefs.scrollSpeed = +scrollSlider.value;
    scrollVal.textContent = `${prefs.scrollSpeed.toFixed(1)}×`;
    savePrefs();
  });
  naturalScroll.addEventListener('change', () => {
    prefs.natural = naturalScroll.checked;
    savePrefs();
  });

  // Prevent iOS bounce/zoom on the page chrome
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());
})();
