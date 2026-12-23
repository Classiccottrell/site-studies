// Score space is normalized; distance reflects the 1200 × 540 drawing surface.
const ratio = 1200 / 540;
const clamp = n => Math.max(0, Math.min(1, n));
const distance = (a, b, aspect = ratio) => Math.hypot((b.x - a.x) * aspect, b.y - a.y);

export function samplePath(points, count, aspect = ratio) {
  if (!points.length) return [];
  const lengths = [0];
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + distance(points[i - 1], points[i], aspect));
  const total = lengths.at(-1);
  if (!total || count < 2) return [points[0]];
  let end = 1;
  return Array.from({ length: count }, (_, i) => {
    const target = total * i / (count - 1);
    while (end < points.length - 1 && lengths[end] < target) end++;
    const t = (target - lengths[end - 1]) / (lengths[end] - lengths[end - 1] || 1);
    const a = points[end - 1], b = points[end];
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
  });
}

export function presetPoints(name) {
  if (name === 'stairs') {
    return samplePath([[.14,.75],[.29,.75],[.29,.6],[.42,.6],[.42,.46],[.57,.46],[.57,.31],[.72,.31],[.72,.23],[.86,.23]].map(([x,y]) => ({x,y})), 144);
  }
  const points = Array.from({ length: 161 }, (_, i) => {
    const t = i / 160;
    const angle = 2 * Math.PI * t;
    if (name === 'loop') return { x: .5 - .32 * Math.cos(angle), y: .5 + .22 * Math.sin(2 * angle - .3) };
    return {
      x: .155 + .70 * t + .135 * Math.sin(angle * 1.55 - .4) * Math.sin(angle / 2),
      y: .50 + .25 * Math.sin(angle * 1.65 - .8) + .052 * Math.cos(angle * 2.8)
    };
  });
  return samplePath(points, 144);
}

const pitches = [50, 53, 55, 57, 60, 62, 65, 67, 69, 72, 74, 77, 79];

export function compose(points, aspect = ratio) {
  const length = points.slice(1).reduce((sum, point, i) => sum + distance(points[i], point, aspect), 0);
  const notes = samplePath(points, Math.min(15, 3 + Math.round(length * 4)), aspect);
  let at = 0;
  return notes.map((point, i) => {
    const next = notes[i + 1] || notes[i - 1] || point;
    const span = distance(point, next, aspect);
    const horizontal = span > 0 ? Math.abs(next.x - point.x) * aspect / span : .5;
    const duration = .24 + .16 * horizontal;
    const midi = pitches[Math.round((1 - clamp(point.y)) * (pitches.length - 1))];
    const note = { midi, at, duration, progress: i / Math.max(1, notes.length - 1) };
    at += duration;
    return note;
  });
}

export function stepFrom(point, key) {
  const offsets = { ArrowLeft: [-.04, 0], ArrowRight: [.04, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] };
  const [dx, dy] = offsets[key];
  return { x: clamp(point.x + dx), y: clamp(point.y + dy) };
}

function mount(drawScore) {
  const get = id => document.getElementById(id);
  const canvas = get('score');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  const play = get('play'), status = get('status');
  const label = play.querySelector('[data-play-label]') || play;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const viewAspect = () => canvas.width / canvas.height;
  const presets = Array.from(document.querySelectorAll('button[data-preset]'));
  let points = presetPoints('drift');
  let pointer = null;
  let repaint = 0;
  let audio;
  let playing = null;

  function selection(name) {
    for (const button of presets) button.setAttribute('aria-pressed', String(button.dataset.preset === name));
  }

  function paint() {
    cancelAnimationFrame(repaint);
    repaint = 0;
    drawScore(ctx, points.length > 160 ? samplePath(points, 160, viewAspect()) : points);
  }

  function describe(prefix) {
    const notes = compose(points, viewAspect());
    const last = notes.at(-1);
    const seconds = (last.at + last.duration).toFixed(1);
    status.textContent = `${prefix} · ${notes.length} ${notes.length === 1 ? 'note' : 'notes'} · ${seconds} s`;
  }

  function playbackUI(on) {
    label.textContent = on ? 'Stop' : 'Play';
    play.setAttribute('aria-pressed', String(on));
    canvas.dataset.playing = String(on);
  }

  function stop(message) {
    if (!playing) return;
    const session = playing;
    playing = null;
    cancelAnimationFrame(session.frame);
    if (session.mix) {
      const now = audio.currentTime;
      session.mix.gain.setTargetAtTime(0, now, .008);
      for (const osc of session.voices) osc.stop(now + .04);
      setTimeout(() => session.mix.disconnect(), 80);
    }
    playbackUI(false);
    paint();
    if (message) describe(message);
  }

  async function togglePlay() {
    if (playing) { stop('Stopped'); return; }
    if (pointer) return;
    const session = { frame: 0, voices: [], mix: null };
    playing = session;
    playbackUI(true);
    let audible = false;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio) {
        audio ||= new Audio();
        if (audio.state !== 'running') {
          await Promise.race([audio.resume(), new Promise(resolve => setTimeout(resolve, 900))]);
        }
        audible = audio.state === 'running';
      }
    } catch { /* Playback can still trace the drawing when sound is unavailable. */ }
    if (playing !== session) return;

    const notes = compose(points, viewAspect());
    const last = notes.at(-1);
    const end = last.at + last.duration;
    const clock = audible ? () => audio.currentTime : () => performance.now() / 1000;
    const start = clock() + .04;
    if (audible) {
      session.mix = audio.createGain();
      session.mix.gain.value = .24;
      session.mix.connect(audio.destination);
      for (const note of notes) {
        const osc = audio.createOscillator(), envelope = audio.createGain();
        const at = start + note.at;
        osc.type = 'triangle';
        osc.frequency.value = 440 * 2 ** ((note.midi - 69) / 12);
        envelope.gain.setValueAtTime(.0001, at);
        envelope.gain.exponentialRampToValueAtTime(.88, at + .015);
        envelope.gain.exponentialRampToValueAtTime(.0001, at + note.duration);
        osc.connect(envelope).connect(session.mix);
        osc.start(at);
        osc.stop(at + note.duration + .008);
        session.voices.push(osc);
      }
    }
    status.textContent = audible ? 'Playing your score.' : 'Audio is unavailable. Following the score in silence.';
    let i = 0;
    function tick() {
      if (playing !== session) return;
      const elapsed = Math.max(0, clock() - start);
      if (elapsed >= end) { stop(audible ? 'Playback complete' : 'Silent playback complete'); return; }
      while (i < notes.length - 1 && elapsed >= notes[i + 1].at) i++;
      const note = notes[i], next = notes[i + 1] || note;
      const t = clamp((elapsed - note.at) / note.duration);
      if (!reducedMotion.matches) drawScore(ctx, points, note.progress + (next.progress - note.progress) * t);
      session.frame = requestAnimationFrame(tick);
    }
    tick();
  }

  function usePreset(name) {
    stop();
    pointer = null;
    points = presetPoints(name);
    selection(name);
    paint();
    describe(name.charAt(0).toUpperCase() + name.slice(1));
  }
  for (const button of presets) button.addEventListener('click', () => usePreset(button.dataset.preset));
  get('reset').addEventListener('click', () => usePreset('drift'));
  play.addEventListener('click', togglePlay);

  function append(event) {
    const rect = canvas.getBoundingClientRect();
    const point = { x: clamp((event.clientX - rect.left) / rect.width), y: clamp((event.clientY - rect.top) / rect.height) };
    if (points.length && distance(point, points.at(-1), viewAspect()) < .003) return;
    if (points.length >= 1000) points = samplePath(points, 160, viewAspect());
    points.push(point);
  }

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || pointer) return;
    stop();
    pointer = { id: event.pointerId, previous: points, preset: presets.find(b => b.getAttribute('aria-pressed') === 'true')?.dataset.preset };
    canvas.setPointerCapture(event.pointerId);
    points = [];
    append(event);
    selection(null);
    paint();
    status.textContent = 'Drawing…';
  });
  canvas.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    append(event);
    if (!repaint) repaint = requestAnimationFrame(paint);
  });
  canvas.addEventListener('pointerup', event => {
    if (pointer?.id !== event.pointerId) return;
    append(event);
    points = samplePath(points, Math.min(points.length, 160), viewAspect());
    pointer = null;
    paint();
    describe('Your score');
  });
  canvas.addEventListener('lostpointercapture', event => {
    if (pointer?.id !== event.pointerId) return;
    points = pointer.previous;
    selection(pointer.preset);
    pointer = null;
    paint();
    describe('Stroke cancelled');
  });
  canvas.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || pointer) return;
    if (event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat) togglePlay();
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    stop();
    const end = points.at(-1);
    const next = stepFrom(end, event.key);
    if (event.shiftKey && !event.repeat) points = [end];
    if (next.x !== end.x || next.y !== end.y) points.push(next);
    if (points.length > 300) points = samplePath(points, 160, viewAspect());
    selection(null);
    paint();
    describe('Your score');
  });

  get('save').addEventListener('click', () => {
    const output = document.createElement('canvas');
    output.width = 1200;
    output.height = 540;
    const print = document.createElement('canvas');
    const fit = Math.min(output.width / canvas.width, output.height / canvas.height);
    print.width = Math.max(1, Math.round(canvas.width * fit));
    print.height = Math.max(1, Math.round(canvas.height * fit));
    drawScore(print.getContext('2d'), points);
    const sheet = output.getContext('2d');
    sheet.fillStyle = '#f4f5ca';
    sheet.fillRect(0, 0, output.width, output.height);
    sheet.drawImage(print, Math.floor((output.width - print.width) / 2), Math.floor((output.height - print.height) / 2));
    output.toBlob(blob => {
      if (!blob) { status.textContent = 'The browser could not export this drawing.'; return; }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'aftertouch-score.png';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      status.textContent = 'PNG exported.';
    }, 'image/png');
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop('Stopped'); });
  window.addEventListener('pagehide', () => stop('Stopped'));
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }
  selection('drift');
  playbackUI(false);
  resize();
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) paint(); });
  describe('Drift');
  document.documentElement.classList.add('instrument-ready');
}

if (typeof document !== 'undefined' && document.getElementById('score')) {
  import('./render.js').then(({ drawScore }) => mount(drawScore)).catch(() => {
    document.getElementById('status').textContent = 'The drawing surface is unavailable in this browser.';
  });
}
