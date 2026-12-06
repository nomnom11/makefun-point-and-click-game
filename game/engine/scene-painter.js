/* scene-painter.js — procedural painting helpers for the point & click scenes.
   Every backdrop is drawn in code (original art, no borrowed images).
   All helpers are deterministic: same inputs, same pixels, every run. */
(function (global) {
  'use strict';

  /* Deterministic PRNG (mulberry32) so grain and scatter never change. */
  function seededRandom(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function vgrad(ctx, x, y, w, h, stops) {
    var g = ctx.createLinearGradient(x, y, x, y + h);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  function hgrad(ctx, x, y, w, h, stops) {
    var g = ctx.createLinearGradient(x, y, x + w, y);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }

  /* Soft radial glow — the focal-point light of a scene. */
  function glow(ctx, x, y, r, color, peakAlpha) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace('A', String(peakAlpha)));
    g.addColorStop(0.45, color.replace('A', String(peakAlpha * 0.45)));
    g.addColorStop(1, color.replace('A', '0'));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function roundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function ellipse(ctx, x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  /* Darken the frame edges so the middle reads as the focal point. */
  function vignette(ctx, w, h, strength) {
    var g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,' + strength + ')');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  /* Deterministic film grain: tiny speckles, fixed seed, same every frame. */
  function grain(ctx, w, h, seed, count, maxAlpha) {
    var rnd = seededRandom(seed);
    ctx.save();
    for (var i = 0; i < count; i++) {
      var x = rnd() * w, y = rnd() * h, s = 1 + rnd() * 1.6;
      ctx.fillStyle = rnd() > 0.5
        ? 'rgba(255,240,200,' + (rnd() * maxAlpha).toFixed(3) + ')'
        : 'rgba(0,0,0,' + (rnd() * maxAlpha).toFixed(3) + ')';
      ctx.fillRect(x, y, s, s);
    }
    ctx.restore();
  }

  /* Wooden floor planks with a one-point perspective feel. */
  function plankFloor(ctx, y0, h, base, dark, line) {
    ctx.fillStyle = base;
    ctx.fillRect(0, y0, 1280, h);
    var rows = 5, rh = h / rows;
    for (var r = 0; r < rows; r++) {
      ctx.fillStyle = r % 2 ? base : dark;
      ctx.fillRect(0, y0 + r * rh, 1280, rh);
      ctx.fillStyle = line;
      ctx.fillRect(0, y0 + r * rh, 1280, 2);
      var off = (r * 370) % 1280;
      ctx.fillRect((off + 210) % 1280, y0 + r * rh, 2, rh);
      ctx.fillRect((off + 760) % 1280, y0 + r * rh, 2, rh);
    }
    /* soft sheen from the lamp / moon */
    var g = ctx.createLinearGradient(0, y0, 0, y0 + h);
    g.addColorStop(0, 'rgba(255,220,150,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, 1280, h);
  }

  /* A simple standing figure silhouette with a warm rim light on one side. */
  function standingFigure(ctx, x, yBase, scale, body, rim) {
    var s = scale;
    ctx.save();
    ctx.translate(x, yBase);
    ctx.scale(s, s);
    ctx.fillStyle = body;
    ctx.beginPath();
    /* head */
    ctx.arc(0, -168, 17, 0, Math.PI * 2);
    /* coat: shoulders to hem */
    ctx.moveTo(-34, -146);
    ctx.quadraticCurveTo(-40, -90, -30, -18);
    ctx.lineTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.lineTo(30, -18);
    ctx.quadraticCurveTo(40, -90, 34, -146);
    ctx.quadraticCurveTo(0, -158, -34, -146);
    ctx.fill();
    /* legs */
    ctx.fillRect(-22, 0, 17, 42);
    ctx.fillRect(5, 0, 17, 42);
    /* arm hint, one hand holding a notebook */
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(30, -140);
    ctx.quadraticCurveTo(52, -110, 44, -78);
    ctx.lineTo(34, -82);
    ctx.quadraticCurveTo(40, -108, 26, -128);
    ctx.closePath();
    ctx.fill();
    /* rim light on the lamp side */
    ctx.strokeStyle = rim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -168, 17, -Math.PI * 0.55, Math.PI * 0.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-34, -146);
    ctx.quadraticCurveTo(-40, -90, -30, -18);
    ctx.stroke();
    ctx.restore();
  }

  global.PNCPaint = {
    seededRandom: seededRandom,
    vgrad: vgrad,
    hgrad: hgrad,
    glow: glow,
    roundedRect: roundedRect,
    ellipse: ellipse,
    vignette: vignette,
    grain: grain,
    plankFloor: plankFloor,
    standingFigure: standingFigure
  };
})(window);
