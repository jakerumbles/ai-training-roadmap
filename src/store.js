import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { schedule, PRE_DONE } from "./plan.js";

const KEY = "ai-training-roadmap:v1";
const EMPTY = { done: {}, days: {}, settings: {} };

// Tick work done before the plan started, once. "pre" remembers which, so an untick sticks.
function withPre(d) {
  const done = { ...d.done }, pre = { ...(d.pre || {}) };
  for (const [id, day] of Object.entries(PRE_DONE)) if (!pre[id]) { pre[id] = 1; if (!done[id]) done[id] = { at: day + "T12:00:00" }; }
  return { ...d, done, pre };
}

function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || "null");
    if (o && typeof o === "object") return withPre({ done: o.done || {}, days: o.days || {}, settings: o.settings || {}, pre: o.pre || {} });
  } catch { /* fall through */ }
  return withPre(EMPTY);
}

export function useRoadmap() {
  const [data, setData] = useState(load);
  const [saveState, setSaveState] = useState("saved");
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try { localStorage.setItem(KEY, JSON.stringify(data)); setSaveState("saved"); }
    catch { setSaveState("error"); }
  }, [data]);

  // keep two open windows in step
  useEffect(() => {
    const on = (e) => { if (e.key === KEY) setData(load()); };
    addEventListener("storage", on);
    return () => removeEventListener("storage", on);
  }, []);

  const S = useMemo(() => schedule(data.days, data.settings), [data.days, data.settings]);

  const toggle = useCallback((id) => {
    if (!id) return;
    setData((d) => {
      const done = { ...d.done };
      if (done[id]) delete done[id]; else done[id] = { at: new Date().toISOString() };
      return { ...d, done };
    });
  }, []);

  const setDay = useCallback((ds, patch) => {
    setData((d) => {
      const days = { ...d.days };
      const next = { ...(days[ds] || {}), ...patch };
      Object.keys(next).forEach((k) => { if (next[k] == null || next[k] === "") delete next[k]; });
      if (Object.keys(next).length) days[ds] = next; else delete days[ds];
      return { ...d, days };
    });
  }, []);

  const restoreDay = useCallback((ds, value) => {
    setData((d) => {
      const days = { ...d.days };
      if (value) days[ds] = value; else delete days[ds];
      return { ...d, days };
    });
  }, []);

  const setSettings = useCallback((patch) => setData((d) => ({ ...d, settings: { ...d.settings, ...patch } })), []);

  const exportData = useCallback(() => {
    const blob = new Blob([JSON.stringify({ app: "ai-training-roadmap", version: 1, exportedAt: new Date().toISOString(), ...data }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    const t = new Date();
    a.download = `roadmap-progress-${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, [data]);

  const importData = useCallback(async (file) => {
    const o = JSON.parse(await file.text());
    if (!o || typeof o !== "object" || !o.done) throw new Error("Not a roadmap backup");
    setData(withPre({ done: o.done || {}, days: o.days || {}, settings: o.settings || {}, pre: o.pre || {} }));
  }, []);

  return { data, S, toggle, setDay, restoreDay, setSettings, exportData, importData, saveState };
}
