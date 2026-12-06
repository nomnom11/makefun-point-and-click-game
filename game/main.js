/* main.js — boots one point & click case: paints the scene, wires the
   hotspots, the dialogue, the two-slot inventory and the story puzzle.
   Query params (for screenshots and testing only, never for cheating):
   ?concept=detective|grove|diner (default detective)
   ?shot=cover|progress|memory|finale (default cover — the live game) */
(function () {
  'use strict';

  var W = 1280, H = 720;
  var params = new URLSearchParams(window.location.search);
  var conceptId = params.get('concept') || 'detective';
  var shot = params.get('shot') || 'cover';

  var scene = (window.PNCScenes && window.PNCScenes[conceptId]) || window.PNCScenes.detective;

  /* Per-case story facts the driver needs: step flags, shot inventories,
     shot dialogue and the finale card. Kept here so scenes stay painters. */
  var CASE_FACTS = {
    detective: {
      steps: ['portraitExamined', 'drawerOpened', 'safeOpened', 'ravenSecret'],
      shotInventory: {
        cover: ['notebook', 'magnifier'],
        progress: ['letter', 'button'],
        memory: ['letter', 'feather'],
        finale: ['letter', 'feather']
      },
      shotLines: {
        progress: { speaker: 'DETECTIVE MARLOWE', line: 'Key in hand, letter on the desk. The safe gave up its secret — now the raven wants its shiny price.' },
        memory: { speaker: 'THE RAVEN', line: 'Caw. You gave me the shiny button, detective — and I saw you take the key, too. The butler did it. Check the seal.' },
        finale: { speaker: 'DETECTIVE MARLOWE', line: 'The seal breaks. The butler’s crest — and Grey’s own hand beneath it. Case closed, before the rain even stops.' }
      },
      finaleTitle: 'CASE CLOSED',
      finaleText: 'The seal breaks. The butler’s crest — and Grey’s own hand beneath it. The rain keeps falling, but the study finally tells the truth.'
    },
    grove: {
      steps: ['petalTaken', 'runeRead', 'foxSecret', 'doorOpen'],
      shotInventory: {
        cover: ['lantern', 'satchel'],
        progress: ['petal', 'satchel'],
        memory: ['rune', 'map'],
        finale: ['rune', 'map']
      },
      shotLines: {
        progress: { speaker: 'TRAVELLER', line: 'Petal in my satchel, runes half-read. The fox is waiting — and the door is listening.' },
        memory: { speaker: 'THE FOX', line: 'You gave the petal and read the runes. I remember, little traveller — the door is yours now.' }
      },
      finaleTitle: 'THE DOOR OPENS',
      finaleText: 'Rune to stone, map to moon — golden light spills out of the open door. Whatever waits beyond, it waited for a story, not a thief.'
    },
    diner: {
      steps: ['jukeboxFixed', 'fuelGiven', 'fueled'],
      shotInventory: {
        cover: ['wrench', 'menu'],
        progress: ['wrench', 'menu'],
        memory: ['fuel', 'burger'],
        finale: ['fuel', 'burger']
      },
      shotLines: {
        progress: { speaker: 'UNIT-7', line: 'Jukebox singing, alien dancing. One fuel cell stands between us and the stars.' },
        memory: { speaker: 'THE ALIEN', line: 'Bleep! You gave the music AND the burger? Zorp remembers kindness. Zorp always remembers.' }
      },
      finaleTitle: 'LIFT-OFF!',
      finaleText: 'Fuel cell in, ticket in hand — seat 7, window. The rocket hums, the diner cheers, and the stars are suddenly very close.'
    }
  };

  var facts = CASE_FACTS[scene.id] || CASE_FACTS.detective;
  var canvas = document.getElementById('scene');
  var ctx = canvas.getContext('2d');
  var speakerEl = document.getElementById('speaker');
  var lineEl = document.getElementById('line');
  var slotsEl = document.getElementById('slots');
  var progressEl = document.getElementById('progress-count');
  var toastEl = document.getElementById('toast');
  var finaleEl = document.getElementById('finale');

  document.title = scene.title + ' — A Point & Click Mystery';
  document.getElementById('game-title').textContent = scene.title;
  document.getElementById('objective').textContent = scene.objective;

  var memory = new DialogueMemory(speakerEl, lineEl);
  var puzzle = new StoryPuzzle(memory, scene.totalSteps);
  var flags = {};
  var inventory = scene.startItems.slice();

  var engine = new HotspotEngine(document.getElementById('hotspots'), onHotspot);

  /* ---- inventory: exactly two slots, painted icons, names, hints ---- */
  function renderInventory() {
    slotsEl.innerHTML = '';
    for (var s = 0; s < 2; s++) {
      var slot = document.createElement('div');
      slot.className = 'slot' + (inventory[s] ? '' : ' empty');
      var item = inventory[s] ? scene.items[inventory[s]] : null;
      if (item) {
        var icon = document.createElement('canvas');
        icon.width = 52; icon.height = 52;
        item.icon(icon.getContext('2d'), 52);
        slot.appendChild(icon);
        var meta = document.createElement('div');
        var name = document.createElement('div');
        name.className = 'name';
        name.textContent = item.name;
        var hint = document.createElement('div');
        hint.className = 'hint';
        hint.textContent = item.hint;
        meta.appendChild(name);
        meta.appendChild(hint);
        slot.appendChild(meta);
      } else {
        var empty = document.createElement('div');
        empty.className = 'name';
        empty.textContent = '— empty —';
        slot.appendChild(empty);
      }
      slotsEl.appendChild(slot);
    }
  }

  /* Carrying an item means remembering it: the NPCs can quote it back. */
  function setInventory(ids) {
    inventory = ids.slice(0, 2);
    for (var i = 0; i < inventory.length; i++) memory.remember(inventory[i]);
    renderInventory();
  }

  var toastTimer = null;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  function refreshHud() {
    progressEl.textContent = puzzle.progressText();
  }

  function repaint() {
    scene.paint(ctx, W, H, flags);
    engine.setDefs(scene.hotspots(flags));
    refreshHud();
  }

  function showFinale() {
    flags.finale = true;
    if (finaleEl) {
      var title = finaleEl.querySelector('h1');
      var text = finaleEl.querySelector('p');
      if (title) title.textContent = facts.finaleTitle;
      if (text) text.textContent = facts.finaleText;
      finaleEl.classList.add('show');
    }
    repaint();
  }

  var sceneActions = scene.actions();

  function onHotspot(id) {
    var action = sceneActions[id];
    if (!action) return;
    var api = {
      memory: memory,
      puzzle: puzzle,
      setInventory: setInventory,
      say: function (speaker, line) { memory.say(speaker, line); }
    };
    var result = action(api) || {};
    /* The painted scene reads `flags`; the story reads `memory`. Keep them
       in step after every action so the picture matches the story. */
    for (var k in memory.flags) if (memory.flags[k]) flags[k] = true;
    if (result.toast) showToast(result.toast);
    if (result.finale) { showFinale(); return; }
    if (result.repaint) repaint(); else refreshHud();
    engine.flash(id);
  }

  /* Hovering a hotspot previews what it is, without erasing the story. */
  var savedLine = null;
  document.addEventListener('hotspot-hover', function (evt) {
    var defs = scene.hotspots(flags);
    var label = '';
    for (var i = 0; i < defs.length; i++) if (defs[i].id === evt.detail.id) label = defs[i].label;
    if (evt.detail.on) {
      if (savedLine === null) savedLine = lineEl.textContent;
      lineEl.textContent = '» ' + label + ' — click to interact.';
    } else if (savedLine !== null) {
      lineEl.textContent = savedLine;
      savedLine = null;
    }
  });

  /* ---- screenshot poses: fixed story states, no randomness ---- */
  function applyShot() {
    if (shot === 'cover') {
      memory.say(scene.intro.speaker, scene.intro.line);
      repaint();
      return;
    }
    var preset = (scene.presets && scene.presets[shot]) || {};
    for (var k in preset) {
      if (preset[k]) {
        flags[k] = true;
        memory.remember(k);
      }
    }
    /* recount solved steps from the preset flags, in story order */
    var done = 0;
    for (var s = 0; s < facts.steps.length; s++) {
      if (flags[facts.steps[s]]) done++;
    }
    puzzle.solvedSteps = done;
    if (shot === 'finale') puzzle.finished = true;
    setInventory(facts.shotInventory[shot] || scene.startItems);
    var shotLine = facts.shotLines[shot];
    if (shotLine) memory.say(shotLine.speaker, shotLine.line);
    else memory.say(scene.intro.speaker, scene.intro.line);
    repaint();
    if (shot === 'finale') showFinale();
  }

  renderInventory();
  memory.say(scene.intro.speaker, scene.intro.line);
  applyShot();
  window.__pncReady = true;
})();
