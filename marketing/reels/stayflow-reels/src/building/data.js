// o = rent paid, f = free, d = rent due. Top floor first.
export const FLOORS = [["oo", "ofo", "oo"], ["ood", "oo", "of"], ["oo", "do", "ooo"], ["of", "ooo", "od"]];
export const ROOM = {w: 2.5, h: 1.95, d: 2.2};
export const beds = [];
FLOORS.forEach((rooms, top) => rooms.forEach((list, r) => [...list].forEach((kind, b) => {
  const floor = FLOORS.length - 1 - top;
  const n = list.length;
  beds.push({
    kind, floor, room: r, name: `Room ${floor + 1}0${r + 1}, bed ${b + 1}`,
    x: (r - 1) * ROOM.w + (b - (n - 1) / 2) * 0.76, y: floor * ROOM.h + 0.08, z: 0.05,
  });
})));
const order = (kind) => beds.filter((b) => b.kind === kind).sort((a, b) => b.y - a.y);
export const free = order("f");
export const due = order("d").map((b, i) => ({...b, amount: ["₹7,000", "₹2,000", "₹8,000"][i]}));
export const TOTAL = beds.length;
