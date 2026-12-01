/* hero3d.js — lightweight pseudo-3D hero layer (no dependencies, ~4 KB).
   Wireframe icosahedron + depth particles on a 2D canvas with real 3D projection.
   Falls back to nothing (static hero stays) on reduced-motion, weak devices, or data-saver. */
(function () {
  "use strict";
  function weak() {
    try {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
      if (navigator.connection && navigator.connection.saveData) return true;
      var cores = navigator.hardwareConcurrency || 8;
      var mem = navigator.deviceMemory || 8;
      if (cores <= 2 || mem <= 2) return true;
      if (cores <= 4 && mem <= 4) return true; // typical low-end phones
    } catch (e) {}
    return false;
  }
  window.initHero3D = function (canvas, opts) {
    if (!canvas || weak()) { if (canvas) canvas.remove(); return; }
    var o = Object.assign({ colors: ["#6366f1", "#38bdf8", "#f472b6"], count: 90, spin: 0.00016, opacity: 0.85, shape: true }, opts || {});
    var ctx = canvas.getContext("2d"), W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    function size() {
      var r = canvas.parentElement.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size(); addEventListener("resize", size, { passive: true });
    // icosahedron vertices (golden ratio) + edges
    var t = (1 + Math.sqrt(5)) / 2, V = [];
    [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]]
      .forEach(function (v) { var l = Math.hypot(v[0], v[1], v[2]); V.push([v[0]/l, v[1]/l, v[2]/l]); });
    var E = [];
    for (var i = 0; i < 12; i++) for (var j = i + 1; j < 12; j++) {
      var d = Math.hypot(V[i][0]-V[j][0], V[i][1]-V[j][1], V[i][2]-V[j][2]);
      if (d < 1.1) E.push([i, j]);
    }
    var P = [];
    for (var k = 0; k < o.count; k++) P.push({ x: Math.random()*2-1, y: Math.random()*2-1, z: Math.random()*2-1, s: 0.6 + Math.random()*1.8, c: k % o.colors.length });
    var mx = 0, my = 0, tmx = 0, tmy = 0;
    addEventListener("pointermove", function (e) {
      tmx = (e.clientX / innerWidth - 0.5) * 0.6; tmy = (e.clientY / innerHeight - 0.5) * 0.6;
    }, { passive: true });
    var visible = true, raf = 0, last = 0;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - last < 1000 / 30) return; // 30 fps cap: light on phones
      last = now;
      mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
      var a = now * o.spin + mx * 2, b = now * o.spin * 0.7 + my * 2;
      var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      var cx = W * 0.72, cy = H * 0.42, R = Math.min(W, H) * 0.30;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = o.opacity;
      if (o.shape) {
        var pts = V.map(function (v) {
          var x = v[0]*ca + v[2]*sa, z = -v[0]*sa + v[2]*ca, y = v[1]*cb - z*sb; z = v[1]*sb + z*cb;
          var p = 1.9 / (1.9 + z);
          return [cx + x * R * p, cy + y * R * p, z];
        });
        E.forEach(function (e, idx) {
          var z = (pts[e[0]][2] + pts[e[1]][2]) / 2;
          ctx.strokeStyle = o.colors[idx % o.colors.length];
          ctx.lineWidth = 1.1;
          ctx.globalAlpha = o.opacity * (0.25 + 0.55 * (1 - (z + 1) / 2));
          ctx.beginPath(); ctx.moveTo(pts[e[0]][0], pts[e[0]][1]); ctx.lineTo(pts[e[1]][0], pts[e[1]][1]); ctx.stroke();
        });
      }
      P.forEach(function (p) {
        var x = p.x*ca + p.z*sa, z = -p.x*sa + p.z*ca, y = p.y*cb - z*sb; z = p.y*sb + z*cb;
        var pr = 1.6 / (1.6 + z);
        var px = W/2 + x * W * 0.5 * pr, py = H/2 + y * H * 0.5 * pr;
        if (px < -10 || px > W + 10 || py < -10 || py > H + 10) return;
        ctx.globalAlpha = o.opacity * 0.7 * (1 - (z + 1) / 2.4);
        ctx.fillStyle = o.colors[p.c];
        ctx.beginPath(); ctx.arc(px, py, p.s * pr, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    raf = requestAnimationFrame(frame);
  };
})();
