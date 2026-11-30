/*
 * Schematics for the projects that have no screenshot. They sit on the same dark surface as the
 * page and use its colours (cool ink, the accent blue, one red for a refusal, one green for a
 * match). Labels are 13 to 15 units in a viewBox about 480 wide, so they stay readable when the
 * figure is scaled down to a phone. Each one shows the actual idea of the project, not decoration.
 * The last one is a live run of simulated annealing.
 */

const INK = '#dbe5f5';
const MUTED = '#8796af';
const GRID = '#202a3a';
const EDGE = '#3b4b66';
const FILL = '#141c29';
const BAR = '#5b8def';
const RED = '#ff7a7a';
const GREEN = '#4cc38a';
const ORANGE = '#ff9a4d';
const BG = '#0f141c';

/** Fleet Planner: buses on a timeline. A trip that overlaps another on the same bus is refused. */
export function fleetFigure() {
  const H0 = 6, H1 = 22, X0 = 66, X1 = 448;
  const hx = (h: number) => X0 + ((h - H0) / (H1 - H0)) * (X1 - X0);
  const rows: [string, [number, number][]][] = [
    ['Bus 12', [[6.5, 9.5], [10, 13], [14.5, 18], [18.5, 21]]],
    ['Bus 14', [[7, 11.5], [12.5, 16], [17, 20.5]]],
    ['Bus 21', [[6, 8.5], [9, 12], [13, 15.5], [16.5, 19.5]]],
    ['Bus 07', [[8, 10.5], [11, 14], [15, 18.5]]],
  ];
  const rowY = (i: number) => 62 + i * 42;
  let s = `<svg class="fig" viewBox="0 0 480 262" role="img" aria-label="Bus timeline where a trip overlapping another on the same bus is rejected">
    <defs><pattern id="fp-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" fill="${RED}" opacity=".4"/></pattern></defs>`;
  for (let h = H0; h <= H1; h += 4) {
    s += `<line x1="${hx(h)}" y1="38" x2="${hx(h)}" y2="${rowY(3) + 26}" stroke="${GRID}" stroke-width="1.2"/>`;
    s += `<text x="${hx(h)}" y="26" text-anchor="middle" font-size="13" fill="${MUTED}">${String(h).padStart(2, '0')}:00</text>`;
  }
  rows.forEach(([name, trips], i) => {
    s += `<text x="0" y="${rowY(i) + 5}" font-size="14" font-weight="600" fill="${INK}">${name}</text>`;
    for (const [a, b] of trips) s += `<rect x="${hx(a)}" y="${rowY(i) - 12}" width="${hx(b) - hx(a)}" height="24" rx="4" fill="${BAR}"/>`;
  });
  // the refused trip
  const ra = hx(10.5), rb = hx(13.5), ry = rowY(1) - 16;
  s += `<rect x="${ra}" y="${ry}" width="${rb - ra}" height="32" rx="4" fill="url(#fp-hatch)" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 3"/>`;
  s += `<path d="M${(ra + rb) / 2} ${ry + 32} V${rowY(3) + 34}" stroke="${RED}" stroke-width="1.4" fill="none"/>`;
  s += `<text x="${(ra + rb) / 2}" y="${rowY(3) + 54}" text-anchor="middle" font-size="14" font-weight="600" fill="${RED}">Overlaps another trip: refused by the database</text>`;
  return s + '</svg>';
}

/** Pharma ledger: the data stays at the company, only a hash and a timestamp go on-chain. */
export function pharmaFigure() {
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string[]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${FILL}" stroke="${EDGE}" stroke-width="1.4"/>
     <text x="${x + 12}" y="${y + 24}" font-size="15" font-weight="700" fill="${INK}">${title}</text>` +
    sub.map((t, i) => `<text x="${x + 12}" y="${y + 44 + i * 17}" font-size="13" fill="${MUTED}">${t}</text>`).join('');
  let s = `<svg class="fig" viewBox="0 0 480 312" role="img" aria-label="Companies keep their data; only hashes and timestamps are written to a private blockchain; an auditor re-hashes and compares">
    <defs>
      <marker id="pf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker>
      <marker id="pf-arg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${GREEN}"/></marker>
    </defs>`;
  s += box(4, 36, 154, 58, 'CMO database', ['data stays here']);
  s += box(4, 122, 154, 58, 'MAH database', ['records stay here']);
  s += `<text x="8" y="112" font-size="13" fill="${MUTED}">hash + time only</text>`;
  s += `<text x="210" y="24" font-size="14" font-weight="700" fill="${INK}">Private blockchain</text>`;
  const hex = ['9f3a', 'b07e', '5d1c', 'e4b8'];
  const time = ['09:12', '09:48', '10:31', '11:05'];
  for (let i = 0; i < 4; i++) {
    const x = 210 + i * 68;
    s += `<rect x="${x}" y="38" width="56" height="72" rx="6" fill="${FILL}" stroke="${EDGE}" stroke-width="1.4"/>`;
    s += `<text x="${x + 6}" y="55" font-size="12" fill="${MUTED}">hash</text><text x="${x + 6}" y="71" font-size="14" font-weight="600" fill="${INK}">${hex[i]}</text>`;
    s += `<text x="${x + 6}" y="89" font-size="12" fill="${MUTED}">time</text><text x="${x + 6}" y="104" font-size="13" fill="${INK}">${time[i]}</text>`;
    if (i < 3) s += `<path d="M${x + 56} 74 H${x + 68}" stroke="${INK}" stroke-width="1.3" marker-end="url(#pf-arr)"/>`;
  }
  s += `<path d="M158 65 C186 65 186 58 204 58" stroke="${INK}" stroke-width="1.3" fill="none" marker-end="url(#pf-arr)"/>`;
  s += `<path d="M158 151 C192 151 192 90 204 90" stroke="${INK}" stroke-width="1.3" fill="none" marker-end="url(#pf-arr)"/>`;
  // the auditor
  s += box(210, 220, 262, 72, 'Auditor', ['gets real records on request,', 'hashes them again, compares']);
  s += `<path d="M81 180 V256 H204" stroke="${INK}" stroke-width="1.3" stroke-dasharray="5 4" fill="none" marker-end="url(#pf-arr)"/>`;
  s += `<text x="90" y="248" font-size="13" fill="${MUTED}">on request</text>`;
  s += `<path d="M330 220 V116" stroke="${GREEN}" stroke-width="1.6" fill="none" marker-end="url(#pf-arg)"/>`;
  s += `<text x="320" y="166" text-anchor="end" font-size="14" font-weight="600" fill="${GREEN}">same hash</text><text x="320" y="184" text-anchor="end" font-size="13" fill="${GREEN}">= data unchanged</text>`;
  return s + '</svg>';
}

/** Food Delivery Optimizer: several vehicles, one depot, stops on a street grid. */
export function foodFigure() {
  type P = [number, number];
  const depot: P = [250, 150];
  const routes: [string, P[]][] = [
    [ORANGE, [[170, 100], [110, 40], [40, 100], [110, 150], [40, 210]]],
    ['#6ea2ff', [[330, 100], [390, 40], [470, 100], [520, 150], [470, 210]]],
    [GREEN, [[250, 210], [170, 260], [250, 300], [330, 260], [390, 210]]],
  ];
  const lpath = (pts: P[]) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) d += ` H${pts[i][0]} V${pts[i][1]}`;
    return d;
  };
  let s = `<svg class="fig" viewBox="0 0 560 340" role="img" aria-label="Three delivery vehicles with routes from one depot across a street grid">`;
  s += `<path d="M0 262 C150 240 300 304 560 232" stroke="#1c2f4d" stroke-width="22" fill="none" opacity=".9"/>`;
  for (const x of [40, 110, 170, 250, 330, 390, 470, 520]) s += `<line x1="${x}" y1="10" x2="${x}" y2="330" stroke="${GRID}" stroke-width="5"/>`;
  for (const y of [40, 100, 150, 210, 260, 300]) s += `<line x1="10" y1="${y}" x2="550" y2="${y}" stroke="${GRID}" stroke-width="5"/>`;
  for (const [color, stops] of routes) {
    s += `<path d="${lpath([depot, ...stops, depot])}" stroke="${color}" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    for (const [x, y] of stops) s += `<circle cx="${x}" cy="${y}" r="6.5" fill="${color}" stroke="${BG}" stroke-width="2.5"/>`;
  }
  s += `<rect x="${depot[0] - 10}" y="${depot[1] - 10}" width="20" height="20" rx="3" fill="${INK}" stroke="${BG}" stroke-width="2.5"/>`;
  s += `<text x="${depot[0] + 18}" y="${depot[1] - 14}" font-size="18" font-weight="700" fill="${INK}">depot</text>`;
  return s + '</svg>';
}

/* ------------------------------------------------------------------ live simulated annealing */

interface Pt { x: number; y: number }

/**
 * One vehicle, a fuel limit, and points it may skip: visit as many as the fuel allows with as little
 * distance as possible. A real run of simulated annealing (add / remove / swap / move / 2-opt moves,
 * Metropolis acceptance, geometric cooling) that restarts on a new random map.
 */
export function mountAnnealing(canvas: HTMLCanvasElement, animate: boolean) {
  const W = 480, H = 320, N = 22;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const g = canvas.getContext('2d')!;
  g.scale(dpr, dpr);

  let pts: Pt[] = [];
  let depot: Pt = { x: W / 2, y: H / 2 };
  let limit = 0;
  let cur: number[] = [];
  let best: number[] = [];
  let curCost = 0;
  let bestCost = 0;
  let T = 0;
  let iter = 0;
  let hold = 0;
  let active = false;
  let raf = 0;
  const ITER = 4200, T0 = 50, T1 = 0.3;
  const alpha = Math.pow(T1 / T0, 1 / ITER);

  const d = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
  const length = (r: number[]) => {
    let s = 0, p = depot;
    for (const i of r) {
      s += d(p, pts[i]);
      p = pts[i];
    }
    return s + d(p, depot);
  };
  const cost = (r: number[]) => {
    const L = length(r);
    return L + 105 * (N - r.length) + 30 * Math.max(0, L - limit);
  };
  const rnd = (n: number) => Math.floor(Math.random() * n);

  function reset() {
    const m = 28;
    pts = Array.from({ length: N }, () => ({ x: m + Math.random() * (W - 2 * m), y: m + 38 + Math.random() * (H - 2 * m - 38) }));
    depot = { x: W / 2 + (Math.random() - 0.5) * 110, y: H / 2 + 14 + (Math.random() - 0.5) * 70 };
    // the fuel only lasts for part of a full tour
    const left = new Set(pts.keys());
    let p = depot, tour = 0;
    while (left.size) {
      let bi = -1, bd = Infinity;
      for (const i of left) {
        const dd = d(p, pts[i]);
        if (dd < bd) { bd = dd; bi = i; }
      }
      tour += bd;
      p = pts[bi];
      left.delete(bi);
    }
    limit = (tour + d(p, depot)) * 0.62;
    // start from a greedy tour that fits the fuel, so there is something to improve
    cur = [];
    {
      const free = new Set(pts.keys());
      let q = depot;
      for (;;) {
        let bi = -1, bd = Infinity;
        for (const i of free) {
          const dd = d(q, pts[i]);
          if (dd < bd) { bd = dd; bi = i; }
        }
        if (bi < 0 || length([...cur, bi]) > limit) break;
        cur.push(bi);
        free.delete(bi);
        q = pts[bi];
      }
    }
    best = cur.slice();
    curCost = bestCost = cost(cur);
    T = T0;
    iter = 0;
    hold = 0;
  }

  function step() {
    const r = cur.slice();
    const kind = rnd(5);
    const out = [] as number[];
    for (let i = 0; i < N; i++) if (!r.includes(i)) out.push(i);
    if (kind === 0 && out.length) r.splice(rnd(r.length + 1), 0, out[rnd(out.length)]);
    else if (kind === 1 && r.length) r.splice(rnd(r.length), 1);
    else if (kind === 2 && r.length > 1) {
      const i = rnd(r.length), j = rnd(r.length);
      [r[i], r[j]] = [r[j], r[i]];
    } else if (kind === 3 && r.length > 1) {
      const [v] = r.splice(rnd(r.length), 1);
      r.splice(rnd(r.length + 1), 0, v);
    } else if (r.length > 2) {
      let i = rnd(r.length), j = rnd(r.length);
      if (i > j) [i, j] = [j, i];
      const seg = r.slice(i, j + 1).reverse();
      r.splice(i, seg.length, ...seg);
    } else return;
    const c = cost(r);
    if (c <= curCost || Math.random() < Math.exp((curCost - c) / T)) {
      cur = r;
      curCost = c;
      if (c < bestCost) {
        best = r.slice();
        bestCost = c;
      }
    }
    T *= alpha;
    iter++;
  }

  function draw(route: number[], final: boolean) {
    g.clearRect(0, 0, W, H);
    g.lineJoin = 'round';
    g.lineCap = 'round';
    const L = length(route);
    g.strokeStyle = final ? INK : MUTED;
    g.lineWidth = final ? 2.4 : 1.6;
    g.beginPath();
    g.moveTo(depot.x, depot.y);
    for (const i of route) g.lineTo(pts[i].x, pts[i].y);
    g.lineTo(depot.x, depot.y);
    g.stroke();
    const on = new Set(route);
    pts.forEach((p, i) => {
      g.beginPath();
      g.arc(p.x, p.y, on.has(i) ? 6 : 5, 0, Math.PI * 2);
      if (on.has(i)) {
        g.fillStyle = INK;
        g.fill();
      } else {
        g.fillStyle = BG;
        g.fill();
        g.strokeStyle = MUTED;
        g.lineWidth = 1.5;
        g.stroke();
      }
    });
    g.fillStyle = ORANGE;
    g.fillRect(depot.x - 8, depot.y - 8, 16, 16);
    // readout
    g.font = '600 14px "IBM Plex Sans", system-ui, sans-serif';
    g.textBaseline = 'alphabetic';
    g.textAlign = 'left';
    g.fillStyle = INK;
    g.fillText(`visited ${route.length} of ${N}`, 12, 22);
    g.fillStyle = L > limit ? RED : INK;
    g.fillText(`distance ${Math.round(L)} / fuel ${Math.round(limit)}`, 12, 42);
    g.textAlign = 'right';
    g.fillStyle = MUTED;
    g.font = '400 14px "IBM Plex Sans", system-ui, sans-serif';
    g.fillText(final ? 'cooled' : `temperature ${T.toFixed(1)}`, W - 12, 22);
  }

  function frame() {
    raf = 0;
    if (!active) return;
    if (iter < ITER) {
      for (let k = 0; k < 14 && iter < ITER; k++) step();
      draw(cur, false);
    } else {
      draw(best, true);
      if (++hold > 170) reset();
    }
    raf = requestAnimationFrame(frame);
  }

  reset();
  if (!animate) {
    while (iter < ITER) step();
    draw(best, true);
    return { setActive() {} };
  }
  draw(cur, false);
  return {
    setActive(on: boolean) {
      active = on;
      if (on && !raf) raf = requestAnimationFrame(frame);
    },
  };
}
