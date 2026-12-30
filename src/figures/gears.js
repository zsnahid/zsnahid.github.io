/**
 * Gears: five meshed gears on a base plate, the largest with a crank. Moving the
 * pointer across a gear pushes it round, and the whole train turns with it, each
 * gear at the speed its teeth give it, then coasts to a stop. The gear under the
 * pointer has the bright edge; at rest the crank gear has it. The slider is the
 * friction: how soon the train stops.
 *
 * One moving number, the crank's angle: every other angle follows from the
 * teeth. The hit test is on the gears' discs, which never move.
 */
const {
  Cam, circ, clamp, disposer, facing, fillet, fit, hull, mk, open, pointer, poly, prism, proj, put,
  reducedMotion, register, ringAt, rings, run, seg, solid, unproj,
} = HL;

const M = 2.7, Z0 = 1.5, Z1 = 4.7, TAU = Math.PI * 2, KICK = 1.5, PUSH = 5, FASTEST = 7;
/** Teeth, then the direction from the gear before to this one, in degrees, and its number of holes. */
const TRAIN = [[22, 0, 5], [12, 0, 0], [18, 75, 4], [10, 110, 0], [18, 190, 3]];

/** The gears: centre, pitch radius, and how each turns with the one before. */
const GEARS = TRAIN.reduce((list, [teeth, deg, holes]) => {
  const r = (M * teeth) / 2, prev = list[list.length - 1], phi = (deg * Math.PI) / 180;
  const far = prev ? prev.r + r : 0;
  list.push({ teeth, r, holes, phi, x: prev ? prev.x + far * Math.cos(phi) : 0, y: prev ? prev.y + far * Math.sin(phi) : 0, ratio: prev ? (-prev.ratio * prev.teeth) / teeth : 1 });
  return list;
}, []);

/** Every gear's angle for a crank angle, so that a tooth always meets a gap. */
function angles(crank) {
  const out = [crank];
  for (let i = 1; i < GEARS.length; i++) {
    const a = GEARS[i - 1], b = GEARS[i], met = ((b.phi - out[i - 1]) * a.teeth) / TAU;
    out.push(b.phi + Math.PI - ((0.5 - met) * TAU) / b.teeth);
  }
  return out;
}

/** A gear's outline about its own centre, corners rounded: [x, y] points. */
function outline({ teeth, r }) {
  const root = r - 1.2 * M, tip = r + 0.92 * M, pts = [];
  for (let k = 0; k < teeth; k++)
    for (const [t, q] of [[-0.31, root], [-0.15, tip], [0.15, tip], [0.31, root]]) {
      const a = ((k + t) / teeth) * TAU;
      pts.push([q * Math.cos(a), q * Math.sin(a)]);
    }
  return fillet(pts, pts.map(() => 0.9), 2);
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let friction = value, crank = -0.62, speed = 0, act = -1, last = null, drawn = NaN;
  const xs = GEARS.flatMap((q) => [q.x - q.r, q.x + q.r]), ys = GEARS.flatMap((q) => [q.y - q.r, q.y + q.r]);
  const x0 = Math.min(...xs) - 8, x1 = Math.max(...xs) + 8, y0 = Math.min(...ys) - 8, y1 = Math.max(...ys) + 8;
  const C = Cam(45, 0.5, 1.62);
  fit(C, [[x0, y0, 0], [x1, y1, -5], [x1, y0, 0], [x0, y1, 0], [0, 0, 26]], 200, 164);
  const P = proj(C), front = facing(C), g = mk("g", {}, svg);
  const [pr, pi] = rings(x0, y0, x1, y1, 12, 1.8);
  put(solid(g), prism(P, front, pr, pi, -5, 0));

  /** A round post, standing still or carried to (x, y). */
  const post = (el, x, y, r, z0, z1) => {
    const at = (R) => circ(R, 32).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
    put(el, prism(P, front, at(r), at(r - 0.9), z0, z1));
  };

  // Farthest first. The tops are level, so a nearer gear only ever covers a farther one's side.
  const gears = GEARS.map((q) => ({ ...q, shape: outline(q) }));
  for (const q of gears.slice().sort((a, b) => a.x + a.y - b.x - b.y)) {
    q.side = mk("path", { class: "fo" }, g);
    q.foot = mk("path", { class: "nf" }, g);
    q.top = mk("path", { class: "sil" }, g);
    q.cuts = mk("path", { class: "nf lo" }, g);
    post(solid(g), q.x, q.y, Math.min(5, q.r * 0.3), Z1, Z1 + 2.5);
  }
  const arm = solid(g), knob = solid(g);

  function drawGear(q, a) {
    const c = Math.cos(a), s = Math.sin(a), n = q.shape.length;
    const pts = q.shape.map(([x, y]) => [q.x + x * c - y * s, q.y + x * s + y * c]);
    const up = pts.map((p) => P(p[0], p[1], Z1)), down = pts.map((p) => P(p[0], p[1], Z0));
    // An edge shows its side when it faces the camera; where a run of them ends, so does the side.
    const seen = pts.map((p, i) => { const b = pts[(i + 1) % n]; return b[1] - p[1] - (b[0] - p[0]) > 0; });
    let side = "", foot = "";
    seen.forEach((on, i) => {
      if (!on) return;
      const j = (i + 1) % n;
      side += poly([up[i], up[j], down[j], down[i]]);
      foot += seg(down[i], down[j]);
      if (!seen[(i + n - 1) % n]) foot += seg(up[i], down[i]);
      if (!seen[j]) foot += seg(up[j], down[j]);
    });
    q.side.setAttribute("d", side);
    q.foot.setAttribute("d", foot);
    q.top.setAttribute("d", poly(up));
    // Holes through the web of a large gear; a small one has a keyway mark, so its turning shows too.
    let cuts = "";
    for (let k = 0; k < (q.holes || 1); k++) {
      const b = a + (k / (q.holes || 1)) * TAU, d = q.holes ? q.r * 0.56 : q.r * 0.55, R = q.holes ? q.r * 0.17 : 1.3;
      const hole = circ(R, 24).map((h) => ({ ...h, u: h.u + q.x + d * Math.cos(b), v: h.v + q.y + d * Math.sin(b) }));
      cuts += poly(ringAt(P, hole, Z1));
      if (q.holes) cuts += open(ringAt(P, run(hole, (h) => h.nu + h.nv < -0.5), Z1 - 1.6));
    }
    q.cuts.setAttribute("d", cuts);
  }

  function draw() {
    if (crank === drawn) return;
    drawn = crank;
    const all = angles(crank), big = gears[0], len = 21;
    gears.forEach((q, i) => drawGear(q, all[i]));
    const hx = big.x + len * Math.cos(crank), hy = big.y + len * Math.sin(crank), z = Z1 + 2.5;
    const ends = [[big.x, big.y, 4.6], [hx, hy, 3.4]].map(([x, y, r]) => circ(r, 28).map((q) => ({ ...q, u: q.u + x, v: q.v + y })));
    put(arm, { sil: poly(hull(ends.flatMap((r) => ringAt(P, r, z).concat(ringAt(P, r, z + 2.6))))), crease: poly(hull(ends.flatMap((r) => ringAt(P, r, z + 2.6)))) });
    post(knob, hx, hy, 2.7, z + 2.6, z + 15);
  }

  const B = register(stage, (dt) => {
    if (reducedMotion()) speed = 0;
    crank += speed * dt;
    speed *= Math.exp(-friction * dt);
    if (Math.abs(speed) < 0.04) speed = 0;
    draw();
    return speed !== 0;
  });
  bag.add(B.unregister);

  function mark() {
    gears.forEach((q, i) => q.top.classList.toggle("hi", i === Math.max(0, act)));
    read.textContent = act < 0 ? "rest" : `gear ${act + 1}`;
  }
  function move(p) {
    const at = unproj(C, p[0], p[1], Z1), i = gears.findIndex((q) => Math.hypot(at[0] - q.x, at[1] - q.y) < q.r + M);
    if (i >= 0) {
      const q = gears[i], rx = at[0] - q.x, ry = at[1] - q.y;
      // How far round the gear the pointer has gone, as a turn of the crank
      const dx = last ? at[0] - last[0] : 0, dy = last ? at[1] - last[1] : 0;
      const turned = clamp((rx * dy - ry * dx) / Math.max(rx * rx + ry * ry, (q.r * q.r) / 6), -0.5, 0.5) / q.ratio;
      if (i !== act && Math.abs(speed) < KICK) speed = KICK * (Math.sign(turned) || 1); // touching a gear sets it off
      speed = clamp(speed + PUSH * turned, -FASTEST, FASTEST);
    }
    last = at;
    if (i !== act) { act = i; mark(); }
    B.wake();
  }

  bag.add(pointer(stage, { move, leave: () => { act = -1; last = null; mark(); } }));
  bag.add(() => svg.replaceChildren());
  mark();

  return { set: (v) => { friction = v; }, destroy: bag.dispose };
}

hairline({
  name: "gears",
  means: "Five meshed gears and a crank: pushing one turns them all, each at its own speed, until they coast to a stop.",
  rules: [1, 4, 7, 9],
  range: [3, 1.6, 1],
  tour: [[180, 124], [236, 180], [166, 187], null],
  mount,
});
