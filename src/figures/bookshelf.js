/**
 * Bookshelf: nine books on a board, no two alike, the last one leaning on the
 * rest. The book under the pointer slides out by its spine and draws its
 * neighbours a little way with it. At rest one book is already part way out,
 * and has the bright edge. The slider is the stagger, in ms.
 *
 * Discrete items: a tween per book, staggered outwards from the one chosen, and
 * a hit test on the books' resting silhouettes, nearest first.
 */
const {
  Cam, disposer, facing, fit, hull, mk, open, pointer, poly, prism, proj, put, rad, register, ringAt,
  rings, rrect, run, solid, tdone, tset, tval, tween,
} = HL;

const D = 44, OUT = 25, REST = 3, REST_OUT = 11, LEAN = 15;
/** Thickness, height, how far the spine stands back, and the heights of its bands as shares of the book's. */
const BOOKS = [
  [13, 66, 0, [0.14, 0.8, 0.87]], [9, 56, 3, [0.84]], [16, 74, 0, [0.12, 0.7, 0.86]], [11, 62, 2, [0.18, 0.82]],
  [8, 69, 1, [0.88]], [14, 58, 3, [0.16, 0.76, 0.84]], [10, 71, 0, [0.14, 0.86]], [12, 53, 2, [0.8]], [10, 63, 1, [0.16, 0.84]],
];
const N = BOOKS.length;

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
  let stag = value, act = -1;

  // Where each book stands; the last leans back until its top meets the one before it.
  let x = 0;
  const places = BOOKS.map(([t], i) => {
    const lean = i === N - 1 ? LEAN : 0;
    if (lean) x += BOOKS[i - 1][1] * Math.tan(rad(lean)); // room for the lean
    const at = { x, lean };
    x += t + 0.5;
    return at;
  });
  const END = x + 6;

  const C = Cam(45, 0.5, 1.84);
  fit(C, [[-6, -4, -5], [END, D + 8, -5], [END, -4, 0], [-6, D + 8, 0], [0, 0, 66], [0, D + OUT, 0], [26, 0, 74]], 200, 166);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg);
  const [br, bi] = rings(-6, -4, END, D + 8, 4, 1.6);
  put(solid(g), prism(P, front, br, bi, -5, 0));

  const o = P(0, 0, 0), y1 = P(0, 1, 0), slide = [y1[0] - o[0], y1[1] - o[1]];
  // Along the board, a nearer book always covers a farther one, however far out either is.
  const books = BOOKS.map(([t, h, back, bands], i) => {
    const at = places[i], s = Math.sin(rad(at.lean)), c = Math.cos(rad(at.lean));
    // A leaning book turns about the foot of its left side, which stays on the board.
    const Q = (u, v, z) => P(at.x + u * c - z * s, v, u * s + z * c);
    const ring = rrect(0, 0, t, D - back, 1.8), pages = rrect(1.5, 1.5, t - 1.5, D - back - 2.6, 0.5);
    const el = solid(g), sil = hull(ringAt(Q, ring, 0).concat(ringAt(Q, ring, h)));
    put(el, { sil: poly(sil), crease: poly(ringAt(Q, pages, h)) });
    // the bands across its spine
    const spine = run(ring, (q) => q.nv > 0.3);
    mk("path", { d: bands.map((b) => open(ringAt(Q, spine, b * h))).join(""), class: "nf" }, el.g);
    return { el, area: sil, out: tween(i === REST ? REST_OUT : 0), drawn: NaN };
  });

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const b of books) {
      const v = tval(b.out, now);
      if (v !== b.drawn) { b.drawn = v; b.el.g.setAttribute("transform", `translate(${slide[0] * v} ${slide[1] * v})`); }
      if (!tdone(b.out, now)) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  /** How far out book i is when book a is chosen: all the way, a third for the next, a little for the one after. */
  const pull = (i, a) => OUT * ([1, 0.3, 0.1][Math.abs(i - a)] ?? 0);

  /** Pulls book a (-1 puts them all back). The stagger spreads out from the book pulled, or the one let go. */
  function choose(a) {
    if (a === act) return;
    const now = performance.now(), from = a < 0 ? act : a;
    act = a;
    books.forEach((b, i) => {
      tset(b.out, a < 0 ? (i === REST ? REST_OUT : 0) : pull(i, a), now, Math.abs(i - from) * stag);
      b.el.sil.classList.toggle("hi", i === (a < 0 ? REST : a));
    });
    read.textContent = a < 0 ? "rest" : `book ${String(a + 1).padStart(2, "0")}`;
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => choose(books.findLastIndex((b) => inside(p, b.area))),
    leave: () => choose(-1),
  }));
  bag.add(() => svg.replaceChildren());
  books[REST].el.sil.classList.add("hi");

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "bookshelf",
  means: "A row of books: the one under the pointer slides out by its spine, and its neighbours follow a little way.",
  rules: [1, 2, 5, 9],
  range: [0, 40, 90],
  tour: [[110, 130], [178, 160], [238, 190], null],
  mount,
});
