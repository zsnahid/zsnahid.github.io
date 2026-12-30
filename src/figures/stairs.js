/**
 * Stairs: six steps up to a landing, with a ball waiting on the second. Point
 * at a step and the ball hops there, landing on every step between; each tread
 * dips a little under it. The chosen tread takes the bright edge; at rest the
 * ball has it. The slider is the height of a hop.
 *
 * Discrete items, with a hit test on the steps' resting silhouettes, nearest
 * first. The ball is thrown, not eased: its arc is a parabola and its pace along
 * the flight is even, as a real one's would be. Every hop takes the same time,
 * and a new choice waits for the hop in the air to land.
 */
const {
  Cam, facing, fit, hull, lerp, mk, open, place, pointer, prism, proj, put, register, ringAt, rings,
  disposer, reducedMotion, solid,
} = HL;

const N = 6, RUN = 18, RISE = 12, W = 60, TOP = 30, SLAB = 3.2, R = 7.5, REST = 1, DIP = 2, HOP = 0.27;

/** Step i, 0 the lowest and nearest: where it starts and ends along the flight, and its resting height. */
const span = (i) => (i === N - 1 ? [0, TOP] : [TOP + (N - 2 - i) * RUN, TOP + (N - 1 - i) * RUN]);
const LONG = span(0)[1];
const height = (i) => (i + 1) * RISE;
const middle = (i) => (span(i)[0] + span(i)[1]) / 2;

/** Whether a point is inside a convex polygon. */
function inside([x, y], pts) {
  let sign = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const c = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
    if (Math.abs(c) < 1e-9) continue;
    if (sign && Math.sign(c) !== sign) return false;
    sign = Math.sign(c);
  }
  return true;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let hop = value, act = -1;
  const C = Cam(45, 0.5, 1.82);
  fit(C, [[-5, -5, -4], [LONG + 6, W + 5, -4], [LONG + 6, -5, 0], [-5, W + 5, 0], [0, 0, height(N - 1)], [15, W / 2, height(N - 1) + 2 * R]], 200, 166);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg);
  const [pr, pi] = rings(-5, -5, LONG + 6, W + 5, 7, 1.6);
  put(solid(g), prism(P, front, pr, pi, -4, 0));

  // From the landing at the back down to the nearest step.
  const steps = [];
  for (let i = N - 1; i >= 0; i--) {
    const [x0, x1] = span(i), h = height(i);
    const [body, bodyIn] = rings(x0, 2, x1, W - 2, 1.6, 0.8), [slab, slabIn] = rings(x0, 0, x1 + 1.6, W, 2.4, 1.3);
    const col = solid(g);
    put(col, { sil: prism(P, front, body, bodyIn, 0, h - SLAB).sil, crease: "" });
    col.sil.classList.remove("sil");
    steps[i] = { slab, slabIn, tread: solid(g), drawn: NaN, area: hull(ringAt(P, slab, 0).concat(ringAt(P, slab, h))) };
  }
  const ball = mk("ellipse", { rx: R * C.S, ry: R * C.S, class: "sil hi" }, g);
  const seam = mk("path", { class: "nf lo" }, g);
  let at = REST, dest = REST, next = REST, f = 0; // the step it stands on, where it is going, the step it is hopping to, and how far

  function draw(s) {
    steps.forEach((st, i) => {
      const h = height(i) - DIP * Math.max(0, 1 - 1.5 * Math.abs(s - i));
      if (h === st.drawn) return;
      st.drawn = h;
      put(st.tread, prism(P, front, st.slab, st.slabIn, h - SLAB, h));
    });
    const i = Math.min(N - 2, Math.floor(s)), q = s - i;
    const x = lerp(middle(i), middle(i + 1), q), ground = lerp(height(i), height(i + 1), q) - DIP * Math.max(0, 1 - 3 * Math.min(q, 1 - q));
    const c = P(x, W / 2, ground + R + 4 * hop * q * (1 - q));
    place(ball, c);
    // the ball's seam, which rolls as it goes
    const turn = 0.7 + s * 1.3, arc = [];
    for (let k = 0; k <= 16; k++) {
      const a = lerp(-Math.PI / 2, Math.PI / 2, k / 16), u = 0.42 * Math.cos(a), v = Math.sin(a);
      arc.push([c[0] + R * C.S * (u * Math.cos(turn) - v * Math.sin(turn)), c[1] + R * C.S * (u * Math.sin(turn) + v * Math.cos(turn))]);
    }
    seam.setAttribute("d", open(arc));
  }

  const B = register(stage, (dt) => {
    if (reducedMotion()) { at = next = dest; f = 0; }
    if (next === at) next = at + Math.sign(dest - at);
    if (next !== at) f += dt / HOP;
    if (f >= 1) { at = next; f = 0; }
    draw(at + (next - at) * f);
    return at !== dest || f > 0;
  });
  bag.add(B.unregister);

  function choose(i) {
    if (i === act) return;
    act = i;
    dest = i < 0 ? REST : i;
    steps.forEach((st, k) => st.tread.sil.classList.toggle("hi", k === i));
    ball.classList.toggle("hi", i < 0);
    read.textContent = i < 0 ? "rest" : `step ${i + 1}`;
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => choose(steps.findIndex((st) => inside(p, st.area))),
    leave: () => choose(-1),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { hop = v; B.wake(); }, destroy: bag.dispose };
}

hairline({
  name: "stairs",
  means: "A ball on a flight of stairs: it hops to the step under the pointer, one step at a time.",
  rules: [1, 5, 8, 9],
  range: [5, 13, 20],
  tour: [[262, 238], [208, 160], [140, 84], null],
  mount,
});
