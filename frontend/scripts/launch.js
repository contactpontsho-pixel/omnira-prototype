export function launch() {
  return new Promise((resolve) => {
    const overlay = document.getElementById("launch");
    const canvas = document.getElementById("launch-canvas");
    const ctx = canvas.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const cx = innerWidth / 2,
      cy = innerHeight / 2;

    if (reduced) {
      finish(600);
      return;
    }

    let t = 0;
    const particles = Array.from({ length: 90 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 180 + Math.random() * 90,
      v: 0.4 + Math.random() * 0.8,
      s: 0.6 + Math.random() * 1.6,
    }));

    function frame() {
      t += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ember ring
      ctx.beginPath();
      ctx.arc(cx, cy, 100 + Math.sin(t / 20) * 3, 0, Math.PI * 2);
      const grad = ctx.createLinearGradient(
        cx - 100,
        cy - 100,
        cx + 100,
        cy + 100,
      );
      grad.addColorStop(0, "#FF6A24");
      grad.addColorStop(1, "#F04438");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3;
      ctx.stroke();

      // particles
      particles.forEach((p) => {
        p.a += 0.01 * p.v;
        const x = cx + Math.cos(p.a) * p.r;
        const y = cy + Math.sin(p.a) * p.r;
        ctx.fillStyle = "rgba(255,106,36,0.7)";
        ctx.beginPath();
        ctx.arc(x, y, p.s, 0, Math.PI * 2);
        ctx.fill();
      });

      if (t < 100) requestAnimationFrame(frame);
      else finish(0);
    }
    frame();

    function finish(delay = 0) {
      setTimeout(() => {
        overlay.classList.add("hidden");
        resolve();
      }, delay);
    }

    document
      .getElementById("skip-launch")
      .addEventListener("click", () => finish(0));
  });
}
