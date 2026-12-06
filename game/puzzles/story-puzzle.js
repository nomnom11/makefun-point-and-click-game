/* puzzles/story-puzzle.js — the story puzzle: each step is unlocked by a
   story reason, never by trying every object on every hotspot. Wrong moves
   answer with a story hint, so the player is never stuck guessing blindly. */
(function (global) {
  'use strict';

  function StoryPuzzle(memory, totalSteps) {
    this.memory = memory;
    this.totalSteps = totalSteps || 4;
    this.solvedSteps = 0;
    this.finished = false;
  }

  /* Mark one story step complete and count it toward the progress meter. */
  StoryPuzzle.prototype.completeStep = function (flag) {
    if (!this.memory.has(flag)) {
      this.memory.remember(flag);
      this.solvedSteps += 1;
    }
    return this.solvedSteps;
  };

  StoryPuzzle.prototype.progressText = function () {
    return this.solvedSteps + ' / ' + this.totalSteps;
  };

  StoryPuzzle.prototype.isFinished = function () {
    return this.finished;
  };

  StoryPuzzle.prototype.finish = function () {
    this.finished = true;
  };

  /* A scripted action: only the right story beat works; anything else hints. */
  function scriptedAction(needs, missingLine, run) {
    return function (memory) {
      for (var i = 0; i < needs.length; i++) {
        if (!memory.has(needs[i])) return { ok: false, hint: missingLine };
      }
      return run(memory);
    };
  }

  global.StoryPuzzle = StoryPuzzle;
  global.scriptedAction = scriptedAction;
})(window);
