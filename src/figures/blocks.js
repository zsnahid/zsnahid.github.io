/**
 * Blocks: a studded baseplate with a model half built on it and its last bricks
 * hovering over their places. Moving the pointer across lowers the bricks home
 * one after another, or lifts them off again. The next brick to land has the
 * bright edge and dashed guides down to its seat. The slider is the gap between
 * hovering bricks.
 *
 * A scrub: x sets how much is built, on a spring per brick. A brick only ever
 * moves straight up, so its place in the paint order never changes.
 */
const {
  Cam, circ, clamp, disposer, extremes, facing, fit, hull, mk, open, pointer, poly, prism, proj, put,
  register, ringAt, rings, run, seg, solid, spring, stepS,
} = HL;

const U = 19, PLATE = 6, HIGH = 14, STUD = 1.8, SR = 5, REST = 5, FROM = 95, TO = 300;
/** The bricks in building order: x, y, width, depth in studs, and layer. */
const BRICKS = [
  [1, 1, 2, 4, 0], [3, 1, 2, 2, 0], [3, 3, 2, 2, 0], [1, 1, 4, 2, 1],
  [1, 3, 2, 2, 1], [3, 1, 2, 2, 2], [1, 1, 2, 2, 2], [1, 1, 2, 2, 3],
];
const N = BRICKS.length;

/** Whether brick a must be painted before brick b: it is behind it, or under it. */
const before = (a, b) =>
  a[0] + a[2] <= b[0] || a[1] + a[3] <= b[1] || (a[4] < b[4] && !(b[0] + b[2] <= a[0] || b[1] + b[3] <= a[1]));

/** The bricks' indexes, back to front. */
function order() {
  const left = BRICKS.map((_, i) => i), out = [];
  while (left.length) {
    const k = left.findIndex((i) => left.every((j) => i === j || before(BRICKS[i], BRICKS[j]) || !before(BRICKS[j], BRICKS[i])));
    out.push(...left.splice(Math.max(0, k), 1));
  }
  return out;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gap = value, built = REST, over = false;
  const C = Cam(45, 0.5, 1.4), E = PLATE * U;
  fit(C, [[0, 0, -5], [E, E, -5], [E, 0, 0], [0, E, 0], [U, U, 4 * HIGH + 62]], 200, 166);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg), up = P(0, 0, 0)[1] - P(0, 0, 1)[1];

  /** Studs on a w × d patch at height z, far ones first. */
  function studs(parent, x, y, w, d, z) {
    for (let s = 0; s <= w + d - 2; s++) for (let i = 0; i < w; i++) {
      const j = s - i;
      if (j < 0 || j >= d) continue;
      const ring = circ(SR, 28).map((q) => ({ ...q, u: q.u + (x + i + 0.5) * U, v: q.v + (y + j + 0.5) * U }));
      mk("path", { d: poly(hull(ringAt(P, ring, z).concat(ringAt(P, ring, z + STUD)))) }, parent);
      mk("path", { d: open(ringAt(P, run(ring, front), z + STUD)), class: "nf lo" }, parent);
    }
  }

  const [pr, pi] = rings(0, 0, E, E, 5, 1.6);
  put(solid(g), prism(P, front, pr, pi, -5, 0));
  studs(g, 0, 0, PLATE, PLATE, 0);

  const bricks = [];
  for (const i of order()) {
    const [x, y, w, d, layer] = BRICKS[i], z = layer * HIGH;
    const [ring, inner] = rings(x * U + 0.4, y * U + 0.4, (x + w) * U - 0.4, (y + d) * U - 0.4, 2.2, 1.4);
    const guide = mk("path", { class: "nf dash" }, g), body = mk("g", {}, g), el = solid(body);
    put(el, prism(P, front, ring, inner, z, z + HIGH));
    studs(body, x, y, w, d, z + HIGH);
    bricks[i] = { z, body, guide, el, ends: extremes(P, ring), sp: spring(0, { eps: 0.04 }), drawn: NaN, next: false };
  }

  /** How high brick i hovers: nothing once it is built, then a step more for each brick still to come before it. */
  const lift = (i) => { const k = i + 1 - built; return k <= 0 ? 0 : gap * (k + 1.4 * Math.min(1, k)); };

  function draw(b) {
    const h = b.sp.x;
    if (h === b.drawn) return;
    b.drawn = h;
    b.body.setAttribute("transform", `translate(0 ${-h * up})`);
    b.guide.setAttribute("d", b.next && h > 0.5 ? b.ends.map((q) => seg(P(q.u, q.v, b.z + h), P(q.u, q.v, b.z))).join("") : "");
  }

  const B = register(stage, (dt) => {
    let moving = false;
    for (const b of bricks) { if (stepS(b.sp, dt)) moving = true; draw(b); }
    return moving;
  });
  bag.add(B.unregister);

  function retarget() {
    const done = Math.floor(built + 1e-6), next = Math.min(N - 1, done);
    bricks.forEach((b, i) => {
      b.sp.t = lift(i);
      if (b.next !== (i === next)) { b.next = i === next; b.drawn = NaN; }
      b.el.sil.classList.toggle("hi", b.next);
    });
    read.textContent = over ? `${done} of ${N}` : "rest";
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = true; built = clamp(((p[0] - FROM) / (TO - FROM)) * N, 0, N); retarget(); },
    leave: () => { over = false; built = REST; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());
  retarget();
  for (const b of bricks) { b.sp.x = b.sp.t; draw(b); } // starts settled

  return { set: (v) => { gap = v; retarget(); }, destroy: bag.dispose };
}

hairline({
  name: "blocks",
  means: "A model on a studded baseplate: moving across it lowers the hovering bricks into place, or lifts them off.",
  rules: [3, 5, 6, 8],
  range: [3, 5.5, 6.5],
  tour: [[110, 170], [205, 150], [302, 170], null],
  mount,
});
