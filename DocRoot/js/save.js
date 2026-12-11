const StoryWalkSave = (() => {
  "use strict";

  const canSave = location.protocol === "http:" || location.protocol === "https:";
  const key = "tidelight4_Codex";

  function readSave() {
    if (!canSave) return null;
    try {
      const value = localStorage.getItem(key);
      if (value === null) return null;
      const save = JSON.parse(value);
      if (save?.saveVersion !== 1 || typeof save.partId !== "string" || typeof save.stepId !== "string") return false;
      const history = Array.isArray(save.history) ? save.history.slice(-12).filter(entry =>
        typeof entry?.partId === "string" && typeof entry?.next === "string" && [0, 1].includes(entry.option)) : [];
      return { partId: save.partId, stepId: save.stepId, history };
    } catch {
      return false;
    }
  }

  function writeSave(partId, stepId, history) {
    if (!canSave) return false;
    try {
      localStorage.setItem(key, JSON.stringify({ saveVersion: 1, partId, stepId, history: history.slice(-12) }));
      return true;
    } catch {
      return false;
    }
  }

  return { canSave, readSave, writeSave };
})();
