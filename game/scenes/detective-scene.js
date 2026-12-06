/* scenes/detective-scene.js — CONCEPT A: "The Locked Study".
   A detective mystery in one rain-lit room. The lamp is the focal point;
   the portrait hides the safe; the raven remembers everything you do. */
(function (global) {
  'use strict';
  var P = global.PNCPaint;

  /* ---- inventory icon painters (tiny 52px canvases, drawn in code) ---- */
  function iconNotebook(ctx, s) {
    ctx.fillStyle = '#2b4a6f'; ctx.fillRect(6, 6, s - 12, s - 12);
    ctx.fillStyle = '#d8c690'; ctx.fillRect(10, 6, 4, s - 12);
    ctx.strokeStyle = '#f2e8d5'; ctx.lineWidth = 2;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(20, 16 + i * 10); ctx.lineTo(s - 10, 16 + i * 10); ctx.stroke();
    }
  }
  function iconMagnifier(ctx, s) {
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(s / 2 - 4, s / 2 - 6, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s / 2 + 6, s / 2 + 4); ctx.lineTo(s - 8, s - 8); ctx.stroke();
    ctx.fillStyle = 'rgba(180,220,255,0.5)';
    ctx.beginPath(); ctx.arc(s / 2 - 4, s / 2 - 6, 11, 0, Math.PI * 2); ctx.fill();
  }
  function iconKey(ctx, s) {
    ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 5; ctx.fillStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(16, s / 2, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, s / 2); ctx.lineTo(s - 10, s / 2); ctx.stroke();
    ctx.fillRect(s - 18, s / 2, 4, 9);
    ctx.fillRect(s - 12, s / 2, 4, 9);
  }
  function iconButton(ctx, s) {
    ctx.fillStyle = '#cfd8e6';
    ctx.beginPath(); ctx.arc(s / 2, s / 2, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8fa3c0';
    ctx.beginPath(); ctx.arc(s / 2 - 5, s / 2 - 5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s / 2 + 5, s / 2 - 5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s / 2 - 5, s / 2 + 5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s / 2 + 5, s / 2 + 5, 3, 0, Math.PI * 2); ctx.fill();
  }
  function iconLetter(ctx, s) {
    ctx.fillStyle = '#f4ecd8'; ctx.fillRect(6, 12, s - 12, s - 24);
    ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(6, 12); ctx.lineTo(s / 2, s / 2 + 4); ctx.lineTo(s - 6, 12); ctx.stroke();
    ctx.fillStyle = '#a33327';
    ctx.beginPath(); ctx.arc(s / 2, s / 2 + 8, 7, 0, Math.PI * 2); ctx.fill();
  }
  function iconFeather(ctx, s) {
    ctx.strokeStyle = '#1c2733'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(s / 2, s - 8); ctx.quadraticCurveTo(s / 2 + 16, s / 2, s / 2 + 4, 8); ctx.stroke();
    ctx.fillStyle = '#2e3d4f';
    ctx.beginPath(); ctx.moveTo(s / 2, s - 8);
    ctx.quadraticCurveTo(s / 2 + 20, s / 2 + 4, s / 2 + 4, 8);
    ctx.quadraticCurveTo(s / 2 - 6, s / 2, s / 2, s - 8);
    ctx.fill();
  }

  var ITEMS = {
    notebook: { id: 'notebook', name: 'Notebook', hint: 'every clue, in ink', icon: iconNotebook },
    magnifier: { id: 'magnifier', name: 'Magnifier', hint: 'for the small print', icon: iconMagnifier },
    key: { id: 'key', name: 'Brass Key', hint: 'warm from the drawer', icon: iconKey },
    button: { id: 'button', name: 'Silver Button', hint: 'shiny. Very shiny.', icon: iconButton },
    letter: { id: 'letter', name: 'Sealed Letter', hint: 'never meant for me', icon: iconLetter },
    feather: { id: 'feather', name: 'Raven Feather', hint: 'a debt, repaid', icon: iconFeather }
  };

  /* ---- the painted room ---- */
  function paint(ctx, W, H, flags) {
    /* wall */
    P.vgrad(ctx, 0, 0, W, 500, [[0, '#3a2c1c'], [0.6, '#2c2114'], [1, '#1d150c']]);
    /* wainscot rail */
    ctx.fillStyle = '#171008'; ctx.fillRect(0, 468, W, 8);
    ctx.fillStyle = '#241a0e'; ctx.fillRect(0, 476, W, 164);
    P.plankFloor(ctx, 640, 80, '#2e2013', '#261a0f', '#171008');

    /* window, rain, moon — left */
    ctx.fillStyle = '#0e1626';
    ctx.fillRect(56, 84, 240, 300);
    ctx.fillStyle = '#101d33';
    ctx.fillRect(66, 94, 220, 280);
    P.glow(ctx, 190, 160, 90, 'rgba(190,215,255,A)', 0.85);
    ctx.fillStyle = '#e8eef7';
    ctx.beginPath(); ctx.arc(190, 160, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c6d4ea';
    ctx.beginPath(); ctx.arc(178, 152, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(200,220,255,0.35)'; ctx.lineWidth = 2;
    for (var r = 0; r < 9; r++) {
      var rx = 80 + r * 22;
      ctx.beginPath(); ctx.moveTo(rx, 100 + (r % 3) * 30); ctx.lineTo(rx - 8, 150 + (r % 3) * 30); ctx.stroke();
    }
    ctx.strokeStyle = '#4a3520'; ctx.lineWidth = 10;
    ctx.strokeRect(56, 84, 240, 300);
    ctx.beginPath(); ctx.moveTo(176, 84); ctx.lineTo(176, 384); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(56, 234); ctx.lineTo(296, 234); ctx.stroke();
    /* windowsill + raven silhouette */
    ctx.fillStyle = '#3a2a18'; ctx.fillRect(44, 384, 264, 14);
    ctx.fillStyle = '#0a0d14';
    ctx.beginPath();
    ctx.ellipse(250, 372, 16, 22, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); ctx.arc(262, 344, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(270, 342); ctx.lineTo(284, 346); ctx.lineTo(270, 350); ctx.closePath(); ctx.fill();

    /* bookshelf — right */
    ctx.fillStyle = '#241a0e'; ctx.fillRect(988, 84, 236, 392);
    var rnd = P.seededRandom(41);
    var palette = ['#7a3b2e', '#2e4a6f', '#4a6b2e', '#6b5a2e', '#5a2e4a', '#2e5a58'];
    for (var shelf = 0; shelf < 3; shelf++) {
      var sy = 100 + shelf * 128;
      for (var b = 0; b < 9; b++) {
        var bw = 18 + rnd() * 8, bx = 1000 + b * 25;
        ctx.fillStyle = palette[Math.floor(rnd() * palette.length)];
        ctx.fillRect(bx, sy + 44 - (30 + rnd() * 26), bw, 30 + rnd() * 26);
      }
      ctx.fillStyle = '#171008'; ctx.fillRect(988, sy + 76, 236, 8);
    }

    /* portrait — centre; swings open once examined, revealing the safe */
    var px = 560, py = 96, pw = 210, ph = 240;
    if (flags.portraitExamined) {
      /* the safe behind the portrait */
      ctx.fillStyle = '#20262e'; ctx.fillRect(px + 18, py + 26, pw - 36, ph - 40);
      ctx.strokeStyle = '#4a5566'; ctx.lineWidth = 4; ctx.strokeRect(px + 18, py + 26, pw - 36, ph - 40);
      ctx.fillStyle = '#39424e';
      ctx.beginPath(); ctx.arc(px + pw / 2, py + ph / 2 - 8, 26, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c9d4e2'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px + pw / 2, py + ph / 2 - 8, 26, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px + pw / 2, py + ph / 2 - 8); ctx.lineTo(px + pw / 2 + 18, py + ph / 2 - 22); ctx.stroke();
      if (flags.safeOpened) {
        ctx.fillStyle = '#f4ecd8';
        P.roundedRect(ctx, px + 48, py + ph - 42, 110, 34, 4); ctx.fill();
        ctx.fillStyle = '#a33327';
        ctx.beginPath(); ctx.arc(px + 103, py + ph - 25, 8, 0, Math.PI * 2); ctx.fill();
      }
      /* portrait swung aside */
      ctx.save();
      ctx.translate(px + pw + 26, py + 8);
      ctx.rotate(0.1);
      ctx.fillStyle = '#c9a24a'; ctx.fillRect(0, 0, 150, 176);
      ctx.fillStyle = '#1c1a20'; ctx.fillRect(8, 8, 134, 160);
      ctx.restore();
    } else {
      ctx.fillStyle = '#c9a24a'; ctx.fillRect(px, py, pw, ph);
      ctx.fillStyle = '#1c1a20'; ctx.fillRect(px + 10, py + 10, pw - 20, ph - 20);
      /* painted ancestor: pale face, dark hair, high collar */
      ctx.fillStyle = '#cbb693';
      ctx.beginPath(); ctx.arc(px + pw / 2, py + 92, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a3230';
      ctx.beginPath(); ctx.arc(px + pw / 2, py + 78, 30, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#14121a';
      ctx.beginPath();
      ctx.moveTo(px + 34, py + ph - 12);
      ctx.quadraticCurveTo(px + pw / 2, py + 128, px + pw - 34, py + ph - 12);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#cbb693';
      ctx.beginPath(); ctx.moveTo(px + pw / 2 - 14, py + 132); ctx.lineTo(px + pw / 2 + 14, py + 132); ctx.lineTo(px + pw / 2, py + 158); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0c0a08';
      ctx.fillRect(px + pw / 2 - 22, py + 88, 9, 5);
      ctx.fillRect(px + pw / 2 + 13, py + 88, 9, 5);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(px + pw / 2 - 3, py + 94, 5, 14);
    }

    /* desk — bottom centre, lamp glow is the focal point */
    ctx.fillStyle = '#3a2a18'; ctx.fillRect(380, 500, 560, 26);
    ctx.fillStyle = '#2a1e10'; ctx.fillRect(400, 526, 40, 114); ctx.fillRect(880, 526, 40, 114);
    ctx.fillStyle = '#241a0e'; ctx.fillRect(420, 526, 120, 96);
    if (flags.drawerOpened) {
      ctx.fillStyle = '#4a3520'; ctx.fillRect(420, 526, 120, 40);
      ctx.fillStyle = '#ffd97a';
      ctx.beginPath(); ctx.arc(480, 520, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#31220f'; ctx.fillRect(420, 526, 120, 96);
      ctx.fillStyle = '#c9a24a';
      ctx.beginPath(); ctx.arc(480, 574, 7, 0, Math.PI * 2); ctx.fill();
    }
    /* papers + inkwell */
    ctx.fillStyle = '#e8dfc8';
    ctx.save(); ctx.translate(600, 512); ctx.rotate(-0.06); ctx.fillRect(0, 0, 110, 74); ctx.restore();
    ctx.fillStyle = '#8a6d3b';
    for (var li = 0; li < 4; li++) ctx.fillRect(610, 524 + li * 12, 88 - li * 12, 3);
    ctx.fillStyle = '#101418';
    ctx.beginPath(); ctx.ellipse(740, 512, 14, 10, 0, 0, Math.PI * 2); ctx.fill();
    /* lamp: brass stem + warm shade + the focal glow */
    P.glow(ctx, 660, 448, 260, 'rgba(255,205,110,A)', flags.finale ? 0.95 : 0.8);
    ctx.fillStyle = '#8a6d1f'; ctx.fillRect(654, 452, 12, 52);
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.moveTo(632, 452); ctx.lineTo(688, 452); ctx.lineTo(676, 414); ctx.lineTo(644, 414); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath(); ctx.ellipse(660, 452, 22, 7, 0, 0, Math.PI * 2); ctx.fill();

    /* the detective, standing in the lamplight */
    P.standingFigure(ctx, 880, 640, 0.94, '#0d0b09', '#ffb347');

    /* the letter on the desk once the safe is open */
    if (flags.safeOpened && !flags.finale) {
      ctx.fillStyle = '#f4ecd8';
      ctx.save(); ctx.translate(560, 500); ctx.rotate(0.08); ctx.fillRect(0, 0, 70, 46); ctx.restore();
      ctx.fillStyle = '#a33327';
      ctx.beginPath(); ctx.arc(596, 522, 8, 0, Math.PI * 2); ctx.fill();
    }

    P.vignette(ctx, W, H, 0.5);
    P.grain(ctx, W, H, 7, 2600, 0.05);
  }

  /* ---- hotspots, placed next to the things they touch ---- */
  function hotspots(flags) {
    var list = [
      { id: 'portrait', x: 596, y: 348, label: 'Portrait of Aldous Grey' },
      { id: 'drawer', x: 396, y: 556, label: 'Desk Drawer' },
      { id: 'raven', x: 96, y: 396, label: 'The Raven' }
    ];
    if (flags.portraitExamined) {
      list.push({ id: 'safe', x: 724, y: 108, label: flags.safeOpened ? 'Open Safe' : 'Wall Safe — Locked', kind: flags.safeOpened ? 'done' : 'locked' });
    } else {
      list.push({ id: 'safe', x: 724, y: 108, label: 'Wall Safe — Locked', kind: 'locked' });
    }
    if (flags.safeOpened) {
      list.push({ id: 'seal', x: 520, y: 470, label: 'The Letter’s Seal' });
    }
    if (flags.portraitExamined) list[0].label = 'Portrait — Swung Aside';
    if (flags.drawerOpened) list[1].label = 'Desk Drawer — Open';
    return list;
  }

  /* ---- story actions: one beat at a time, each with a reason ---- */
  function actions() {
    return {
      portrait: function (api) {
        if (!api.memory.has('portraitExamined')) {
          api.puzzle.completeStep('portraitExamined');
          api.memory.say('DETECTIVE MARLOWE', 'The eyes follow me. And the frame — it swings. There is a safe behind Aldous Grey.');
          return { toast: 'Something clicks behind the portrait…', repaint: true };
        }
        api.memory.sayBest('DETECTIVE MARLOWE', [
          { when: ['ravenSecret'], text: 'Grey hid the letter. The raven knew. The seal will tell the rest.' },
          { text: 'The portrait hangs open, like a mouth that already told its secret.' }
        ]);
        return { repaint: false };
      },
      drawer: function (api) {
        if (!api.memory.has('drawerOpened')) {
          api.puzzle.completeStep('drawerOpened');
          api.setInventory(['key', 'button']);
          api.memory.say('DETECTIVE MARLOWE', 'A brass key — and a silver button, shiny enough to blind a magpie. The notebook goes back in my coat.');
          return { toast: 'Found: Brass Key + Silver Button', repaint: true };
        }
        api.memory.sayBest('DETECTIVE MARLOWE', [
          { when: ['key'], text: 'Empty now, except for dust and the smell of old paper.' },
          { text: 'The drawer is empty. Whatever it hid, I am holding it.' }
        ]);
        return { repaint: false };
      },
      safe: function (api) {
        if (!api.memory.has('portraitExamined')) {
          api.memory.say('DETECTIVE MARLOWE', 'Locked tight. But the portrait frame looks loose — as if it has been swung before.');
          return { toast: 'Examine the portrait first', repaint: false };
        }
        if (!api.memory.has('key')) {
          api.memory.say('DETECTIVE MARLOWE', 'A brass lock for a brass key. The drawer may still be hiding one.');
          return { toast: 'It needs a brass key', repaint: false };
        }
        if (!api.memory.has('safeOpened')) {
          api.puzzle.completeStep('safeOpened');
          api.setInventory(['letter', 'button']);
          api.memory.say('DETECTIVE MARLOWE', 'The safe gives up its letter. Sealed in red wax — never meant for my eyes. The key stays in the lock.');
          return { toast: 'Found: Sealed Letter', repaint: true };
        }
        api.memory.say('DETECTIVE MARLOWE', 'The safe stands open and empty. Its secret is on my desk now.');
        return { repaint: false };
      },
      raven: function (api) {
        if (api.memory.has('ravenSecret')) {
          api.memory.sayBest('THE RAVEN', [
            { when: ['key', 'button'], text: 'Caw. You took the key AND the shiny button. I saw you, detective. I see everything in this room.' },
            { text: 'The butler did it. Check the seal, detective — the seal never lies.' }
          ]);
          return { repaint: false };
        }
        if (api.memory.has('button')) {
          api.puzzle.completeStep('ravenSecret');
          api.setInventory(['letter', 'feather']);
          api.memory.say('THE RAVEN', 'Shiny… for ME? Then hear this, detective: the butler did it. Check the seal — the seal never lies. Take my feather. A debt, repaid.');
          return { toast: 'The raven trades a secret for the button', repaint: true };
        }
        api.memory.say('THE RAVEN', 'Caw. It watches my hands. It likes shiny things, I think — and I have nothing shiny to offer. Yet.');
        return { repaint: false };
      },
      seal: function (api) {
        if (!api.memory.has('ravenSecret')) {
          api.memory.say('DETECTIVE MARLOWE', 'Red wax, pressed with a butler’s crest. It means nothing to me yet — someone in this room knows more.');
          return { toast: 'Someone here knows more…', repaint: false };
        }
        api.puzzle.finish();
        api.memory.say('DETECTIVE MARLOWE', 'The seal breaks. The butler’s crest — and Grey’s own hand beneath it. Case closed, before the rain even stops.');
        return { finale: true, repaint: true };
      }
    };
  }

  global.PNCScenes = global.PNCScenes || {};
  global.PNCScenes.detective = {
    id: 'detective',
    title: 'THE LOCKED STUDY',
    objective: 'Find what the letter hides. The raven is watching.',
    totalSteps: 4,
    startItems: ['notebook', 'magnifier'],
    items: ITEMS,
    intro: { speaker: 'DETECTIVE MARLOWE', line: 'Rain on the glass, a cold lamp, and a letter I was never meant to read.' },
    paint: paint,
    hotspots: hotspots,
    actions: actions,
    presets: {
      cover: {},
      progress: { portraitExamined: true, drawerOpened: true, key: true, button: true, safeOpened: true },
      memory: { portraitExamined: true, drawerOpened: true, key: true, button: true, safeOpened: true, ravenSecret: true },
      finale: { portraitExamined: true, drawerOpened: true, key: true, button: true, safeOpened: true, ravenSecret: true, finale: true }
    }
  };
})(window);
