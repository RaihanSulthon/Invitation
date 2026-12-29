const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
  clamp = (a, b, c) => Math.min(c, Math.max(a, b));
