// hoi/data/focus/lib.js
// F() makes one focus: id, name, grid position, icon, effects, and options (days, req, any, xor,
// avail, bypass, desc, ai).

export const F = (id, name, x, y, icon, fx = {}, o = {}) => ({
  id, name, x, y, icon, fx,
  days: o.days ?? 70, req: o.req, any: o.any, xor: o.xor, avail: o.avail, bypass: o.bypass, desc: o.desc, ai: o.ai,
});
