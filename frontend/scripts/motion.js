export const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export function spring(el, { from = {}, to = {} } = {}) {
  if (reduced()) {
    Object.assign(el.style, to);
    return;
  }
  Object.assign(el.style, from);
  requestAnimationFrame(() => {
    el.style.transition =
      "transform 320ms cubic-bezier(0.22,1.2,0.36,1), opacity 200ms ease";
    Object.assign(el.style, to);
  });
}

export function stagger(children, delay = 30) {
  [...children].forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(6px)";
    setTimeout(
      () => spring(el, { to: { opacity: 1, transform: "none" } }),
      i * delay,
    );
  });
}
