/**
 * Notepad: a ring-bound pad of ten ruled sheets on a card back. How far up the
 * pad the pointer is sets how deep it is thumbed: the sheets above that depth
 * peel back and fan out, and the sheet they uncover takes the bright edge. At
 * rest the top three are already curling. The slider is the peel, in degrees.
 *
 * Discrete items: a tween per sheet, staggered from the depth chosen, and a hit
 * test on the ground plane, which never moves.
 */
const {
  Cam, clamp, facing, fillet, fit, mk, open, pointer, poly, prism, proj, put, rad, register, rings,
  disposer, lerp, seg, solid, tdone, tset, tval, tween, unproj,
} = HL;

const N = 10, W = 78, L = 104, TK = 1.7, STEP = 30, REST = 3, REST_PEEL = 21;
const LOOPS = 9, LINES = [[26, 1], [38, 0.86], [50, 0.94], [62, 0.42], [74, 0], [86, 0]];

/** A sheet's outline in its own plane, [across, along], with points along its long sides to bend at. */
const OUTLINE = (() => {
  const corners = fillet([[0, 0], [W, 0], [W, L], [0, L]], [1, 1, 5, 5]), out = [];
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % corners.length], n = Math.max(1, Math.round(Math.abs(b[1] - a[1]) / 5));
    for (let k = 0; k < n; k++) out.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]);
  });
  return out;
})();

/** The bend of a sheet peeled th degrees: flat at the rings, then curving up. Gives [y, z] at a distance along it. */
function bend(th) {
  const M = 52, pts = [[0, 0]];
  for (let k = 0; k < M; k++) {
    const a = rad(th) * clamp((k + 0.5) / M / 0.6, 0, 1), [y, z] = pts[k];
    pts.push([y + (L / M) * Math.cos(a), z + (L / M) * Math.sin(a)]);
  }
  return (s) => {
    const q = clamp(s / L, 0, 1) * M, k = Math.min(M - 1, Math.floor(q));
    return [lerp(pts[k][0], pts[k + 1][0], q - k), lerp(pts[k][1], pts[k + 1][1], q - k)];
  };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let peel = value, depth = -1;
  const C = Cam(45, 0.5, 2.08);
  fit(C, [[-3, -5, -4], [W + 3, L + 3, -4], [W + 3, -5, 0], [-3, L + 3, 0], [0, 0, N * TK + 8]], 200, 166);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg);
  const [ring, inner] = rings(-3, -5, W + 3, L + 3, 6, 1.4);
  put(solid(g), prism(P, front, ring, inner, -4, 0));

  // Sheet 0 is the top one, so the last to be painted.
  const sheets = [];
  for (let i = N - 1; i >= 0; i--) {
    const s = mk("g", {}, g);
    sheets[i] = { face: mk("path", { class: i ? "" : "sil" }, s), rules: mk("path", { class: "nf lo" }, s), a: tween(0), drawn: NaN };
  }
  // The binding: wire loops through the far edge, over every sheet.
  for (let k = 0; k < LOOPS; k++) {
    const x = lerp(6, W - 6, k / (LOOPS - 1)), loop = [];
    for (let j = 0; j <= 14; j++) {
      const a = lerp(-0.15, 1.12, j / 14) * Math.PI;
      loop.push(P(x, 1 + 5 * Math.cos(a), N * TK - 3 + 7.5 * Math.sin(a)));
    }
    mk("path", { d: open(loop), class: "nf sil" }, g);
  }

  function draw(i, th) {
    const sh = sheets[i];
    if (th === sh.drawn) return;
    sh.drawn = th;
    const at = bend(th), z0 = (N - i) * TK;
    const w = (x, s) => { const [y, z] = at(s); return P(x, y, z + z0); };
    sh.face.setAttribute("d", poly(OUTLINE.map(([x, s]) => w(x, s))));
    sh.rules.setAttribute("d", LINES.map(([s, len]) => seg(w(9, s), w(9 + (W - 18) * (len || 1), s))).join(""));
  }

  /** How far sheet i is peeled when d sheets are: the top one most, each under it a little less. */
  const angle = (i, d, most) => (i < d ? most * (1 - (0.62 * i) / d) : 0);

  const B = register(stage, (_dt, now) => {
    let moving = false;
    sheets.forEach((sh, i) => { draw(i, tval(sh.a, now)); if (!tdone(sh.a, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  function turn(now = performance.now()) {
    const d = depth < 0 ? REST : depth, most = depth < 0 ? REST_PEEL : peel;
    sheets.forEach((sh, i) => {
      tset(sh.a, angle(i, d, most), now, Math.abs(i - d) * STEP);
      // At rest the top sheet is the mark; under the pointer it is the sheet uncovered.
      sh.face.classList.toggle("hi", i === (depth < 0 ? 0 : d));
    });
    read.textContent = depth < 0 ? "rest" : `sheet ${String(d + 1).padStart(2, "0")}`;
    B.wake();
  }
  function choose(d) { if (d !== depth) { depth = d; turn(); } }

  bag.add(pointer(stage, {
    move: (p) => {
      const [x, y] = unproj(C, p[0], p[1], N * TK);
      if (x < -12 || x > W + 16 || y < -14 || y > L + 16) return choose(-1);
      choose(clamp(1 + Math.floor((1 - y / L) * (N - 1)), 1, N - 1));
    },
    leave: () => choose(-1),
  }));
  bag.add(() => svg.replaceChildren());
  turn(-1e6); // starts settled

  return { set: (v) => { peel = v; turn(); }, destroy: bag.dispose };
}

hairline({
  name: "notepad",
  means: "A ring-bound notepad: the sheets above the pointer peel back and fan out to uncover the one it chose.",
  rules: [1, 2, 5, 8],
  range: [18, 30, 36],
  tour: [[150, 212], [198, 172], [250, 134], null],
  mount,
});
