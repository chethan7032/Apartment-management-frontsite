import timing from "./timing.json";

// The animation was choreographed on STORY times. timing.anchors holds when each of those
// moments happens in the current voice-over, so a slower voice slows the pictures with it.
const X = timing.anchors.map((a) => a[1]);
const Y = timing.anchors.map((a) => a[0]);

// Monotone cubic interpolation: speeds change smoothly and never run backwards.
const curve = (xs, ys) => {
  const h = xs.slice(1).map((x, i) => x - xs[i]);
  const d = h.map((w, i) => (ys[i + 1] - ys[i]) / w);
  const m = xs.map((_, i) => {
    if (i === 0) return d[0];
    if (i === xs.length - 1) return d[d.length - 1];
    const a = 2 * h[i] + h[i - 1];
    const b = h[i] + 2 * h[i - 1];
    return (a + b) / (a / d[i - 1] + b / d[i]);
  });
  return (x) => {
    let i = xs.findIndex((v) => v > x) - 1;
    if (x <= xs[0]) return ys[0] + (x - xs[0]) * m[0];
    if (i < 0) return ys[ys.length - 1] + (x - xs[xs.length - 1]) * m[m.length - 1];
    const u = (x - xs[i]) / h[i];
    return (1 + 2 * u) * (1 - u) ** 2 * ys[i] + u * (1 - u) ** 2 * h[i] * m[i] + u * u * (3 - 2 * u) * ys[i + 1] + u * u * (u - 1) * h[i] * m[i + 1];
  };
};
export const toStory = curve(X, Y);
export const lines = timing.lines;
export const duration = timing.duration;
