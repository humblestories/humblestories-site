/* Harrow Point Light at night: one white flash every ten seconds (Fl W 10s).
   The beam sweeps a full circle every 10 s and flashes when it faces the reader. */
(function () {
  var canvas = document.getElementById("beam");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PERIOD = 10000;
  var W = 0, H = 0, dpr = 1, stars = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = [];
    var n = Math.round(W * H / 9000);
    for (var i = 0; i < n; i++) {
      stars.push({ x: Math.random() * W, y: Math.random() * H * 0.55, r: Math.random() * 1.1 + 0.2, a: Math.random() * 0.5 + 0.15 });
    }
  }

  function draw(t) {
    var horizon = H * 0.62;
    var lx = W > 700 ? W * 0.74 : W * 0.7;      // lamp position
    var towerH = Math.min(H * 0.3, 190);
    var baseY = horizon - 8;
    var ly = baseY - towerH;

    // sky
    var sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#08121a"); sky.addColorStop(1, "#16303f");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, horizon);
    stars.forEach(function (s) {
      ctx.globalAlpha = s.a; ctx.fillStyle = "#e7ecea";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // lake
    var lake = ctx.createLinearGradient(0, horizon, 0, H);
    lake.addColorStop(0, "#0f2330"); lake.addColorStop(1, "#0c1720");
    ctx.fillStyle = lake; ctx.fillRect(0, horizon, W, H - horizon);

    // beam: angle 0 means pointing at the reader
    var theta = ((t % PERIOD) / PERIOD) * Math.PI * 2;
    var side = Math.sin(theta);           // -1 left .. 1 right
    var toward = Math.cos(theta);         // 1 toward reader, -1 away
    var flash = Math.pow(Math.max(0, toward), 14);

    var reach = W * 1.1;
    var spread = 0.05 + flash * 0.25;
    var ex = lx + side * reach;
    var alpha = 0.06 + 0.22 * (1 - Math.abs(toward)) * (toward < 0 ? 0.45 : 1);
    if (toward > -0.97) {
      var g = ctx.createLinearGradient(lx, ly, ex, ly);
      g.addColorStop(0, "rgba(241,211,138," + (alpha + 0.15) + ")");
      g.addColorStop(1, "rgba(241,211,138,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(ex, ly - reach * spread * 0.6);
      ctx.lineTo(ex, ly + reach * spread * 0.6);
      ctx.closePath(); ctx.fill();
    }

    // point and tower silhouette
    ctx.fillStyle = "#060d12";
    ctx.beginPath();
    ctx.moveTo(lx - W * 0.42, horizon + 2);
    ctx.quadraticCurveTo(lx - 60, horizon - 22, lx - 20, baseY);
    ctx.lineTo(lx + 60, baseY + 2);
    ctx.quadraticCurveTo(lx + W * 0.2, horizon - 6, W + 10, horizon - 2);
    ctx.lineTo(W + 10, horizon + 10); ctx.lineTo(lx - W * 0.42, horizon + 10);
    ctx.closePath(); ctx.fill();
    var bw = towerH * 0.13, tw = towerH * 0.085;
    ctx.beginPath();
    ctx.moveTo(lx - bw, baseY); ctx.lineTo(lx - tw, ly + 14); ctx.lineTo(lx + tw, ly + 14); ctx.lineTo(lx + bw, baseY);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(lx - tw - 5, ly + 10, (tw + 5) * 2, 4);           // gallery
    ctx.fillRect(lx - tw * 0.8, ly - 12, tw * 1.6, 3);              // lantern roof
    ctx.beginPath(); ctx.moveTo(lx - tw * 0.8, ly - 12); ctx.lineTo(lx, ly - 22); ctx.lineTo(lx + tw * 0.8, ly - 12); ctx.fill();
    // keeper's house
    ctx.fillRect(lx + bw + 2, baseY - towerH * 0.18, towerH * 0.32, towerH * 0.18);
    ctx.beginPath();
    ctx.moveTo(lx + bw - 2, baseY - towerH * 0.18);
    ctx.lineTo(lx + bw + 2 + towerH * 0.16, baseY - towerH * 0.28);
    ctx.lineTo(lx + bw + 6 + towerH * 0.32, baseY - towerH * 0.18);
    ctx.fill();

    // lantern glow and flash
    var glowR = 10 + flash * 70;
    var glow = ctx.createRadialGradient(lx, ly, 0, lx, ly, glowR);
    glow.addColorStop(0, "rgba(255,244,214," + (0.85 + flash * 0.15) + ")");
    glow.addColorStop(0.35, "rgba(241,211,138," + (0.35 + flash * 0.5) + ")");
    glow.addColorStop(1, "rgba(241,211,138,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(lx, ly, glowR, 0, Math.PI * 2); ctx.fill();

    // reflection on the water
    if (flash > 0.02) {
      var ref = ctx.createLinearGradient(0, horizon, 0, H);
      ref.addColorStop(0, "rgba(241,211,138," + flash * 0.35 + ")");
      ref.addColorStop(1, "rgba(241,211,138,0)");
      ctx.fillStyle = ref;
      ctx.fillRect(lx - 3 - flash * 10, horizon + 6, 6 + flash * 20, H - horizon);
    }
  }

  function frame(now) {
    draw(now);
    if (!document.hidden) requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", function () { resize(); if (reduce) draw(0); });
  if (reduce) { draw(0); return; }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) requestAnimationFrame(frame); });
  requestAnimationFrame(frame);
})();
