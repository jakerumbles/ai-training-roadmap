import { useEffect, useMemo, useRef, useState } from "react";
import {
  PHASES, PH, PLAN, STEP, PINS, TRIPS, START, DAYS_OFF, KIND, ITEM_MIN, ALL_PLAN_IDS,
  addD, parse, todayS, nice, longD, daysBetween, weekStart, hm, clock, clockShort,
  MON, MONL, WD, WDL, entryOf, itemsFor, countable, phaseColor, linkOf,
} from "./plan.js";
import { useRoadmap } from "./store.js";
import { INTRO, PHASE_PLAIN, SECTIONS } from "./overview.js";

/* ---------------- small pieces ---------------- */
const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const I = {
  today: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  week: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M3 9h18M8 2v4M16 2v4M8 13v4M12 13v4M16 13v4" /></>,
  cal: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M3 9h18M8 2v4M16 2v4" /><circle cx="8" cy="14" r=".6" fill="currentColor" /><circle cx="12" cy="14" r=".6" fill="currentColor" /><circle cx="16" cy="14" r=".6" fill="currentColor" /><circle cx="8" cy="18" r=".6" fill="currentColor" /><circle cx="12" cy="18" r=".6" fill="currentColor" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
  road: <><path d="M4 6h10M4 12h16M4 18h7" /><circle cx="17" cy="6" r="2" /><circle cx="14" cy="18" r="2" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>,
  left: <path d="M15 18l-6-6 6-6" />,
  right: <path d="M9 18l6-6-6-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  flame: <path d="M12 22c4 0 7-2.7 7-7 0-3.5-2.5-6.5-4-8-.5 2-1.5 3.5-3 4.5C12 8 10.5 4.5 8 2c0 4-3 6.5-3 11 0 5 3 9 7 9z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  plane: <path d="M10.2 13.8L3 11l1.5-1.5 9 1L18 6a2 2 0 0 1 3 3l-4.5 4.5 1 9L16 24l-2.8-7.2-3 3V23l-1.5 1-1-4-4-1 1-1.5h3.2z" />,
  coffee: <><path d="M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z" /><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M7 2v3M11 2v3" /></>,
};

function Ring({ value, size = 120, stroke = 10, label, sub }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, value || 0));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent)" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - v)} transform={`rotate(-90 ${size / 2} ${size / 2})`} className="ring-arc" />
      </svg>
      <div className="ring-in"><b>{label}</b>{sub && <small>{sub}</small>}</div>
    </div>
  );
}
const Bar = ({ value, color, h = 6 }) => (
  <div className="bar" style={{ height: h }}><i style={{ width: `${Math.round(Math.max(0, Math.min(1, value || 0)) * 100)}%`, background: color || undefined }} /></div>
);
const Check = ({ on, onClick, label, size = "md" }) => (
  <button type="button" className={`check ${size}`} aria-pressed={!!on} aria-label={(on ? "Mark not done: " : "Mark done: ") + label} onClick={onClick}>
    <Icon d={I.check} size={size === "sm" ? 13 : 17} />
  </button>
);
const Links = ({ keys }) => {
  const ls = (keys || []).map(linkOf).filter(Boolean);
  if (!ls.length) return null;
  return <div className="links">{ls.map(([t, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer"><Icon d={I.link} size={13} />{t}</a>)}</div>;
};
const firstLink = (x) => (x.links || []).map(linkOf).find(Boolean);
const Dot = ({ color }) => <span className="dot" style={{ background: color }} />;

/* ---------------- helpers over state ---------------- */
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  return now;
}
const minsOf = (d) => d.getHours() * 60 + d.getMinutes();

function dayStats(S, data, ds) {
  const L = countable(itemsFor(S, ds, data.settings));
  const d = L.filter((x) => data.done[x.id]).length;
  const min = L.reduce((a, x) => a + x.m, 0), dmin = L.filter((x) => data.done[x.id]).reduce((a, x) => a + x.m, 0);
  return { n: L.length, d, min, dmin };
}
function phaseRange(S, ph) { return [S.dateOf[ph.days[0].id], S.dateOf[ph.days[ph.days.length - 1].id]]; }
function phaseDone(data, ph) { const n = ph.items.length; const d = ph.items.filter((id) => data.done[id]).length; return { n, d, v: n ? d / n : 0 }; }

function streakOf(S, data) {
  let s = 0, ds = todayS();
  const t = dayStats(S, data, ds); if (t.n && t.d === t.n) s++;
  ds = addD(ds, -1);
  while (ds >= START) {
    const e = entryOf(S, ds);
    if (e.day || (e.pin && countable(e.pin.items).length)) { const st = dayStats(S, data, ds); if (st.n && st.d === st.n) s++; else break; }
    ds = addD(ds, -1);
  }
  return s;
}

/* ================================================================ */
export default function App() {
  const R = useRoadmap();
  const { data, S } = R;
  const now = useNow();
  const td = todayS();

  const [view, setView] = useState(() => routeFromHash());
  const [sel, setSel] = useState(td);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("ai-training-roadmap:theme") || "dark");

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem("ai-training-roadmap:theme", theme); }, [theme]);
  useEffect(() => {
    const on = () => setView(routeFromHash());
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  const go = (v) => { location.hash = v; setView(v); window.scrollTo({ top: 0 }); };
  const openDay = (ds) => { setSel(ds); go("today"); };

  const showToast = (msg, undo) => {
    setToast({ msg, undo, k: Date.now() });
  };
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 7000); return () => clearTimeout(t); }, [toast]);

  const dayAction = (ds, act) => {
    const before = data.days[ds] ? { ...data.days[ds] } : null;
    const undo = () => R.restoreDay(ds, before);
    if (act === "off") { R.setDay(ds, { state: "off" }); showToast(`${nice(ds)} is off. Everything after it moved back a day.`, undo); }
    if (act === "on") { R.setDay(ds, { state: DAYS_OFF[ds] ? "on" : null }); showToast(`${nice(ds)} is back in the plan.`, undo); }
    if (act === "work") { R.setDay(ds, { state: "work" }); showToast(`You're studying ${nice(ds)}. The plan moved a day earlier.`, undo); }
    if (act === "rest") { R.setDay(ds, { state: null }); showToast(`${nice(ds)} is a rest day again.`, undo); }
  };

  // overall numbers
  const total = useMemo(() => {
    const d = ALL_PLAN_IDS.filter((id) => data.done[id]).length;
    let min = 0;
    for (const id in data.done) min += ITEM_MIN[id] ?? (id.startsWith("rev.") ? 30 : 0);
    return { n: ALL_PLAN_IDS.length, d, v: d / ALL_PLAN_IDS.length, min };
  }, [data.done]);
  const streak = useMemo(() => streakOf(S, data), [S, data]);
  const curEntry = entryOf(S, td);
  const curPhase = curEntry.day ? PH[curEntry.day.phase] : PHASES.find((p) => phaseRange(S, p)[1] >= td) || PHASES[PHASES.length - 1];

  const ctx = { data, S, R, td, now, sel, setSel, openDay, dayAction, total, streak, curPhase };

  return (
    <div className="app">
      <Sidebar view={view} go={go} ctx={ctx} theme={theme} setTheme={setTheme} openSettings={() => setSettingsOpen(true)} />
      <main className="main">
        {view === "today" && <TodayView ctx={ctx} />}
        {view === "week" && <WeekView ctx={ctx} />}
        {view === "calendar" && <CalendarView ctx={ctx} />}
        {view === "roadmap" && <RoadmapView ctx={ctx} />}
        {view === "overview" && <OverviewView ctx={ctx} />}
        <footer className="foot">
          <p>Saved in this browser on this Mac. Use Settings to download a backup now and then.</p>
          <p>When the plan changes, tell Claude and it updates this site. Your progress stays.</p>
        </footer>
      </main>
      {settingsOpen && <Settings ctx={ctx} theme={theme} setTheme={setTheme} close={() => setSettingsOpen(false)} />}
      {toast && (
        <div className="toast" role="status" key={toast.k}>
          <span>{toast.msg}</span>
          {toast.undo && <button onClick={() => { toast.undo(); setToast(null); }}>Undo</button>}
        </div>
      )}
    </div>
  );
}
function routeFromHash() {
  const h = location.hash.replace("#", "");
  return ["today", "week", "calendar", "roadmap", "overview"].includes(h) ? h : "today";
}

/* ---------------- sidebar ---------------- */
function Sidebar({ view, go, ctx, theme, setTheme, openSettings }) {
  const { S, data, total, streak, curPhase } = ctx;
  const pd = phaseDone(data, curPhase);
  const [ps, pe] = phaseRange(S, curPhase);
  const nav = [["today", "Today", I.today], ["week", "Week", I.week], ["calendar", "Calendar", I.cal], ["roadmap", "Roadmap", I.road], ["overview", "Overview", I.info]];
  return (
    <aside className="side">
      <div className="brand">
        <div className="logo"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="none" stroke="var(--line2)" strokeWidth="5" /><path d="M20 7a13 13 0 1 1-12.4 17" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" /></svg></div>
        <div><b>AI Training Roadmap</b><small>{nice(START)} to {nice(S.end)}</small></div>
      </div>
      <nav className="nav" aria-label="Views">
        {nav.map(([v, label, ic]) => (
          <a key={v} href={"#" + v} aria-current={view === v ? "page" : undefined} onClick={(e) => { e.preventDefault(); go(v); }}>
            <Icon d={ic} /> <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="side-stats">
        <div className="side-card overall">
          <Ring value={total.v} size={92} stroke={9} label={`${Math.round(total.v * 100)}%`} />
          <div>
            <div className="lab">Whole plan</div>
            <div className="big-num">{total.d}<span>/{total.n}</span></div>
            <div className="mut">blocks done</div>
          </div>
        </div>
        <div className="side-card">
          <div className="lab">Current phase</div>
          <div className="phase-name"><Dot color={curPhase.color} />{curPhase.name}</div>
          <Bar value={pd.v} color={curPhase.color} />
          <div className="mut small-row"><span>{nice(ps)} to {nice(pe)}</span><span>{Math.round(pd.v * 100)}%</span></div>
        </div>
        <div className="side-mini">
          <div><Icon d={I.flame} size={16} /><b>{streak}</b><span>day streak</span></div>
          <div><Icon d={I.clock} size={16} /><b>{Math.round(total.min / 60)}h</b><span>studied</span></div>
        </div>
      </div>
      <div className="side-foot">
        <button className="ghost" onClick={openSettings}><Icon d={I.gear} /> Settings</button>
        <button className="ghost icon-only" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          <Icon d={theme === "dark" ? I.sun : I.moon} />
        </button>
      </div>
    </aside>
  );
}

/* ---------------- shared header ---------------- */
function PageHead({ title, kicker, children, right }) {
  return (
    <header className="page-head">
      <div className="ph-left">
        {kicker && <div className="kicker">{kicker}</div>}
        <h1>{title}</h1>
        {children && <div className="chips">{children}</div>}
      </div>
      {right && <div className="ph-right">{right}</div>}
    </header>
  );
}
function Stepper({ onPrev, onNext, onToday, todayLabel = "Today", disabledToday }) {
  return (
    <div className="stepper">
      <button className="sq" onClick={onPrev} aria-label="Previous"><Icon d={I.left} /></button>
      <button className="pill-btn" onClick={onToday} disabled={disabledToday}>{todayLabel}</button>
      <button className="sq" onClick={onNext} aria-label="Next"><Icon d={I.right} /></button>
    </div>
  );
}

/* ---------------- TODAY ---------------- */
function TodayView({ ctx }) {
  const { data, S, R, td, now, sel, setSel, dayAction } = ctx;
  const ds = sel, e = entryOf(S, ds), isToday = ds === td;
  const L = itemsFor(S, ds, data.settings);
  const st = dayStats(S, data, ds);
  const nowM = minsOf(now);
  const ph = e.day ? PH[e.day.phase] : null;

  useEffect(() => {
    const on = (ev) => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
      if (ev.key === "ArrowLeft") setSel((s) => addD(s, -1));
      if (ev.key === "ArrowRight") setSel((s) => addD(s, 1));
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, [setSel]);

  const timed = L.some((x) => x.s != null);
  const open = L.filter((x) => x.id && !x.opt && !data.done[x.id]);
  const current = isToday && timed ? L.find((x) => x.s <= nowM && nowM < x.s + x.m) : null;
  const next = current && current.id && !data.done[current.id] ? current : (isToday && timed ? open.find((x) => x.s + x.m > nowM) : null) || open[0];

  let kicker = isToday ? "Today" : ds < td ? `${daysBetween(ds, td)} day${daysBetween(ds, td) > 1 ? "s" : ""} ago` : `In ${daysBetween(td, ds)} day${daysBetween(td, ds) > 1 ? "s" : ""}`;
  const [wd, md] = longD(ds).split(", ");

  return (
    <div className="view">
      <PageHead
        kicker={kicker}
        title={<><span className="thin">{wd},</span> {md}</>}
        right={<Stepper onPrev={() => setSel(addD(ds, -1))} onNext={() => setSel(addD(ds, 1))} onToday={() => setSel(td)} disabledToday={isToday} />}
      >
        {ph && <span className="chip"><Dot color={ph.color} />{ph.name}</span>}
        {e.day && <span className="chip">Study day {e.day.g + 1} of {PLAN.length}</span>}
        {e.day && <span className="chip">{hm(st.min)} planned</span>}
        {e.pin && <span className="chip">{/trip/i.test(e.pin.label) && <Icon d={I.plane} size={14} />}{e.pin.label}</span>}
        {e.off && <span className="chip">Day off</span>}
        {e.rest && <span className="chip">Rest day</span>}
      </PageHead>

      {(e.day || (e.pin && L.length)) && (
        <section className="hero-grid">
          <div className="card hero-progress">
            <Ring value={st.n ? st.d / st.n : 0} size={128} stroke={11} label={`${st.d}/${st.n}`} sub="done" />
            <div>
              <div className="lab">{isToday ? "Today's progress" : "This day's progress"}</div>
              <div className="hero-num">{hm(st.dmin)}</div>
              <div className="mut">of {hm(st.min)} finished</div>
            </div>
          </div>
          <div className="card hero-next">
            {next ? (
              <>
                <div className="lab">{next === current ? "Right now" : "Up next"}</div>
                <div className="hero-title">{next.title}</div>
                <div className="hero-meta">
                  <span className="kind-tag" style={{ "--k": next.kind === "deep" ? phaseColor(next.phase) : KIND[next.kind]?.color }}>{KIND[next.kind]?.label}</span>
                  {next.s != null ? <span>{clock(next.s)} to {clock(next.s + next.m)}</span> : <span>{hm(next.m)}, any time</span>}
                  {isToday && next.s != null && next.s > nowM && <span className="accent-txt">starts in {hm(next.s - nowM)}</span>}
                  {isToday && next === current && <span className="accent-txt">{hm(next.s + next.m - nowM)} left</span>}
                </div>
                <div className="hero-actions">
                  <button className="btn primary" onClick={() => R.toggle(next.id)}><Icon d={I.check} size={16} /> Mark done</button>
                </div>
              </>
            ) : (
              <>
                <div className="lab">All clear</div>
                <div className="hero-title">Everything for this day is done.</div>
                <div className="mut">Nice work. Rest up for the next one.</div>
              </>
            )}
          </div>
          {ph && <PhaseCard ctx={ctx} ph={ph} />}
        </section>
      )}

      <section className="today-grid">
        <div className="card schedule">
          <div className="card-head">
            <h2>Schedule</h2>
            {e.day && <StartTime ctx={ctx} />}
          </div>
          <Bar value={st.n ? st.d / st.n : 0} />
          {e.off && <Empty title="Day off" body={S.sched[ds]?.reason || "This day's work moved to your next study day."} action={<button className="btn" onClick={() => dayAction(ds, "on")}>Put this day back in the plan</button>} />}
          {e.before && <Empty title="Before the plan starts" body={`Day one is ${longD(START)}.`} />}
          {e.after && <Empty title="Past the end of the plan" body={`The last study day is ${longD(S.end)}.`} />}
          {e.pin && !L.length && <Empty icon={/trip/i.test(e.pin.label) ? I.plane : I.coffee} title={e.pin.label} body="Nothing planned. Enjoy it." />}
          {e.rest && <Empty icon={I.coffee} title="Rest day" body="Sundays are off so the study weeks stay sustainable. A short weekly review is the only thing on the list." />}
          {timed ? <Timeline ctx={ctx} items={L} isToday={isToday} nowM={nowM} /> : L.length > 0 && <ItemList ctx={ctx} items={L} />}
        </div>

        <div className="today-side">
          <DayControls ctx={ctx} ds={ds} e={e} st={st} />
          <Notes key={ds} ctx={ctx} ds={ds} />
          <ComingUp ctx={ctx} ds={ds} />
        </div>
      </section>
    </div>
  );
}

function PhaseCard({ ctx, ph }) {
  const { data, S, openDay } = ctx;
  const pd = phaseDone(data, ph);
  const [ps, pe] = phaseRange(S, ph);
  const nextStep = ph.steps.map(([k]) => STEP[ph.id + "." + k]).find((s) => s.ids.some((id) => !data.done[id]));
  return (
    <div className="card hero-phase" style={{ "--pc": ph.color }}>
      <div className="lab">Phase</div>
      <div className="phase-title"><Dot color={ph.color} />{ph.name}</div>
      <p className="mut phase-goal">{ph.goal}</p>
      <Bar value={pd.v} color={ph.color} h={8} />
      <div className="small-row mut"><span>{nice(ps)} to {nice(pe)}</span><span>{pd.d} of {pd.n} blocks</span></div>
      {nextStep && <div className="phase-next"><span className="mut">Next milestone</span><button className="linkish" onClick={() => openDay(S.dateOf[PLAN.find((d) => d.deep.some((b) => nextStep.ids.includes(b.id)))?.id] || ps)}>{nextStep.title}</button></div>}
    </div>
  );
}

function StartTime({ ctx }) {
  const { data, R } = ctx;
  return (
    <label className="start-time">
      <span>Day starts</span>
      <input type="time" value={data.settings.start || "08:30"} onChange={(e) => e.target.value && R.setSettings({ start: e.target.value })} />
    </label>
  );
}

const PX = 1.32; // pixels per minute
function Timeline({ ctx, items, isToday, nowM }) {
  const { data, R } = ctx;
  const t0 = Math.floor(items[0].s / 60) * 60;
  const last = items[items.length - 1];
  const t1 = Math.ceil((last.s + last.m) / 60) * 60;
  const hours = []; for (let t = t0; t <= t1; t += 60) hours.push(t);
  const height = (t1 - t0) * PX;
  const showNow = isToday && nowM >= t0 && nowM <= t1;
  return (
    <div className="tl" style={{ height: height + 8 }}>
      {hours.map((t) => (
        <div key={t} className="tl-hour" style={{ top: (t - t0) * PX }}>
          <span>{clockShort(t)}<small>{t >= 720 ? "pm" : "am"}</small></span>
        </div>
      ))}
      <div className="tl-track">
        {items.map((x, i) => {
          const top = (x.s - t0) * PX, h = Math.max(x.m * PX - 6, 44);
          if (x.kind === "break") return (
            <div key={"b" + i} className="tl-break" style={{ top, height: h }}><Icon d={I.coffee} size={15} />{x.title} · {hm(x.m)}</div>
          );
          const color = x.kind === "deep" ? phaseColor(x.phase) : KIND[x.kind]?.color;
          const done = !!data.done[x.id];
          const live = isToday && x.s <= nowM && nowM < x.s + x.m;
          const compact = h < 80;
          return (
            <div key={x.id} className={`blk ${compact ? "compact" : ""} ${done ? "done" : ""} ${live ? "live" : ""}`} style={{ top, height: h, "--k": color }}>
              <Check on={done} onClick={() => R.toggle(x.id)} label={x.title} />
              <div className="blk-body">
                <div className="blk-meta">
                  <span className="blk-kind">{KIND[x.kind]?.label}{x.part ? ` · ${x.part}` : ""}</span>
                  <span className="blk-time">{clock(x.s)} – {clock(x.s + x.m)}</span>
                </div>
                <div className="blk-title" title={compact && x.detail ? x.detail : undefined}><span className="tt">{compact && firstLink(x) ? <a href={firstLink(x)[1]} target="_blank" rel="noopener noreferrer">{x.title}<Icon d={I.link} size={13} /></a> : x.title}</span>{x.opt && <span className="opt">optional</span>}{x.tier && <span className={`tier ${x.tier.toLowerCase()}`}>{x.tier}</span>}{compact && (x.links || []).slice(1).map(linkOf).filter(Boolean).map(([l, u]) => <a key={u} className="xlink" href={u} target="_blank" rel="noopener noreferrer">{l}</a>)}</div>
                {!compact && x.detail && <p className="blk-detail">{x.detail}</p>}
                {!compact && <Links keys={x.links} />}
              </div>
              {live && <div className="blk-progress" style={{ width: `${((nowM - x.s) / x.m) * 100}%` }} />}
            </div>
          );
        })}
        {showNow && <div className="tl-now" style={{ top: (nowM - t0) * PX }}><span>{clock(nowM)}</span></div>}
      </div>
    </div>
  );
}

function ItemList({ ctx, items }) {
  const { data, R } = ctx;
  return (
    <div className="ilist">
      {items.map((x) => {
        const done = !!data.done[x.id];
        return (
          <div key={x.id} className={`irow ${done ? "done" : ""}`} style={{ "--k": KIND[x.kind]?.color }}>
            <Check on={done} onClick={() => R.toggle(x.id)} label={x.title} />
            <div className="blk-body">
              <div className="blk-meta"><span className="blk-kind">{KIND[x.kind]?.label}</span><span className="blk-time">{hm(x.m)}, any time</span></div>
              <div className="blk-title">{x.title}{x.opt && <span className="opt">optional</span>}{x.tier && <span className={`tier ${x.tier.toLowerCase()}`}>{x.tier}</span>}</div>
              {x.detail && <p className="blk-detail">{x.detail}</p>}
              <Links keys={x.links} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Empty({ title, body, action, icon }) {
  return (
    <div className="empty">
      {icon && <div className="empty-ic"><Icon d={icon} size={22} /></div>}
      <h3>{title}</h3>
      <p>{body}</p>
      {action}
    </div>
  );
}

function DayControls({ ctx, ds, e, st }) {
  const { td, dayAction, data } = ctx;
  const isToday = ds === td;
  if (e.day) return (
    <div className="card ctl">
      <h3>{isToday ? "Can't study today?" : ds < td ? "Missed this day?" : "Not studying this day?"}</h3>
      <p>{isToday ? "Today's plan moves to your next study day, and everything after it shifts back one day." : "This day's plan moves to the next study day, and everything after it shifts back one day."} Ticked items stay ticked. Trip days don't move.</p>
      <button className="btn primary wide" onClick={() => dayAction(ds, "off")}>{isToday ? "Can't make today" : "Take this day off"}</button>
      {data.days[ds]?.state === "work" && <button className="btn wide" onClick={() => dayAction(ds, "rest")}>Make it a rest day again</button>}
      {ds < td && st.d < st.n && <p className="mut tiny">Taking a missed day off moves its work forward, so nothing gets lost.</p>}
    </div>
  );
  if (e.off) return (
    <div className="card ctl"><h3>Day off</h3><p>Putting this day back pulls every later day one step earlier.</p><button className="btn wide" onClick={() => dayAction(ds, "on")}>Undo day off</button></div>
  );
  if (e.rest) return (
    <div className="card ctl"><h3>Want to study anyway?</h3><p>Studying this day pulls the whole plan one day earlier.</p><button className="btn wide" onClick={() => dayAction(ds, "work")}>Study this day</button></div>
  );
  if (e.pin) return (
    <div className="card ctl"><h3>{e.pin.label}</h3><p>{/trip/i.test(e.pin.label) && !/before/i.test(e.pin.label) ? "Trip days stay pinned to their dates, so moving other days never pushes study into your trip." : "This day is pinned to its date, so moving other days never changes it."}</p></div>
  );
  return null;
}

function Notes({ ctx, ds }) {
  const { data, R } = ctx;
  const [v, setV] = useState(data.days[ds]?.note || "");
  const t = useRef();
  const change = (val) => { setV(val); clearTimeout(t.current); t.current = setTimeout(() => R.setDay(ds, { note: val.trim() ? val : null }), 500); };
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <div className="card">
      <h3>Notes</h3>
      <textarea value={v} onChange={(e) => change(e.target.value)} placeholder="What clicked, what didn't, what to revisit" aria-label={`Notes for ${nice(ds)}`} />
    </div>
  );
}

function ComingUp({ ctx, ds }) {
  const { S, openDay } = ctx;
  const rows = []; let d = addD(ds, 1);
  while (rows.length < 5 && d <= S.end) { const e = entryOf(S, d); if (e.day) rows.push([d, e.day]); d = addD(d, 1); }
  if (!rows.length) return null;
  return (
    <div className="card">
      <h3>Coming up</h3>
      <ul className="upnext">
        {rows.map(([d, day]) => (
          <li key={d}>
            <button onClick={() => openDay(d)}>
              <span className="up-date"><b>{parse(d).getDate()}</b><small>{WD[parse(d).getDay()]}</small></span>
              <span className="up-title"><Dot color={phaseColor(day.phase)} />{day.deep[0].title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- WEEK ---------------- */
function WeekView({ ctx }) {
  const { data, S, R, td, sel, openDay } = ctx;
  const [ws, setWs] = useState(() => weekStart(sel));
  const we = addD(ws, 6);
  const days = Array.from({ length: 7 }, (_, i) => addD(ws, i));
  const sums = days.reduce((a, d) => { const s = dayStats(S, data, d); a.min += s.min; a.dmin += s.dmin; a.n += s.n; a.d += s.d; return a; }, { min: 0, dmin: 0, n: 0, d: 0 });
  const isThis = ws <= td && td <= we;
  const phasesIn = [...new Set(days.map((d) => entryOf(S, d).day?.phase).filter(Boolean))].map((id) => PH[id]);
  return (
    <div className="view">
      <PageHead kicker={isThis ? "This week" : "Week"} title={`${nice(ws)} – ${parse(ws).getMonth() === parse(we).getMonth() ? parse(we).getDate() : nice(we)}`}
        right={<Stepper onPrev={() => setWs(addD(ws, -7))} onNext={() => setWs(addD(ws, 7))} onToday={() => setWs(weekStart(td))} todayLabel="This week" disabledToday={isThis} />}>
        {phasesIn.map((p) => <span key={p.id} className="chip"><Dot color={p.color} />{p.name}</span>)}
      </PageHead>
      <section className="stat-row">
        <div className="card stat"><div className="lab">Planned</div><div className="stat-num">{hm(sums.min)}</div></div>
        <div className="card stat"><div className="lab">Done</div><div className="stat-num">{hm(sums.dmin)}</div><Bar value={sums.min ? sums.dmin / sums.min : 0} /></div>
        <div className="card stat"><div className="lab">Blocks</div><div className="stat-num">{sums.d}<span>/{sums.n}</span></div></div>
      </section>
      <div className="week-scroll">
        <div className="week">
          {days.map((d) => {
            const e = entryOf(S, d), L = itemsFor(S, d, data.settings).filter((x) => x.id), s = dayStats(S, data, d);
            const color = e.day ? phaseColor(e.day.phase) : "var(--line2)";
            return (
              <div key={d} className={`wcol ${d === td ? "today" : ""} ${e.off || e.rest || e.pin ? "quiet" : ""}`} style={{ "--pc": color }}>
                <button className="whead" onClick={() => openDay(d)}>
                  <span className="wd">{WD[parse(d).getDay()]}</span>
                  <span className="wn">{parse(d).getDate()}</span>
                  {d === td && <span className="today-badge">Today</span>}
                </button>
                {s.n > 0 && <Bar value={s.d / s.n} color={e.day ? color : undefined} h={4} />}
                {e.off && <div className="wlabel">Day off</div>}
                {e.rest && <div className="wlabel">Rest</div>}
                {e.pin && <div className="wlabel">{/trip/i.test(e.pin.label) && <Icon d={I.plane} size={14} />}{e.pin.label}</div>}
                <div className="witems">
                  {L.map((x) => {
                    const done = !!data.done[x.id];
                    const k = x.kind === "deep" ? phaseColor(x.phase) : KIND[x.kind]?.color;
                    return (
                      <div key={x.id} className={`witem ${done ? "done" : ""} ${x.kind === "deep" ? "deep" : ""}`} style={{ "--k": k }}>
                        <Check size="sm" on={done} onClick={() => R.toggle(x.id)} label={x.title} />
                        <div>
                          <div className="wi-title">{firstLink(x) && x.kind !== "deep" ? <a href={firstLink(x)[1]} target="_blank" rel="noopener noreferrer">{x.title}</a> : x.title}</div>
                          <div className="wi-meta">{x.s != null ? clock(x.s) : "Any time"} · {hm(x.m)}{x.part ? ` · ${x.part.replace("Part ", "").replace(" of ", "/")}` : ""}{x.opt ? " · optional" : ""}{x.tier ? ` · ${x.tier}` : ""}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------- CALENDAR ---------------- */
function CalendarView({ ctx }) {
  const { data, S, td, sel, openDay } = ctx;
  const [mon, setMon] = useState(() => { const d = parse(sel); return [d.getFullYear(), d.getMonth()]; });
  const [y, m] = mon;
  const shift = (n) => { const d = new Date(y, m + n, 1); setMon([d.getFullYear(), d.getMonth()]); };
  const first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= nd; d++) cells.push(`${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
  while (cells.length % 7) cells.push(null);
  const inMonth = cells.filter(Boolean);
  const phasesIn = [...new Set(inMonth.map((d) => entryOf(S, d).day?.phase).filter(Boolean))].map((id) => PH[id]);
  const studyDays = inMonth.filter((d) => entryOf(S, d).day).length;
  const isThis = parse(td).getFullYear() === y && parse(td).getMonth() === m;
  return (
    <div className="view">
      <PageHead kicker={`${studyDays} study days`} title={<>{MONL[m]} <span className="thin">{y}</span></>}
        right={<Stepper onPrev={() => shift(-1)} onNext={() => shift(1)} onToday={() => { const d = parse(td); setMon([d.getFullYear(), d.getMonth()]); }} todayLabel="This month" disabledToday={isThis} />}>
        {phasesIn.map((p) => <span key={p.id} className="chip"><Dot color={p.color} />{p.name}</span>)}
      </PageHead>
      <div className="card cal-card">
        <div className="cal">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => <div key={w} className="cal-wd">{w}</div>)}
          {cells.map((ds, i) => {
            if (!ds) return <div key={"x" + i} className="cell blank" />;
            const e = entryOf(S, ds), s = dayStats(S, data, ds);
            const full = s.n && s.d === s.n;
            let cls = "cell", label = "", color = null;
            if (e.day) { color = phaseColor(e.day.phase); label = e.day.deep[0].title; }
            else if (e.pin) { cls += " pin"; label = e.pin.label; }
            else if (e.off) { cls += " off"; label = "Day off"; }
            else if (e.rest) { cls += " rest"; label = "Rest"; }
            else cls += " out";
            if (ds === td) cls += " today";
            if (full && e.day) cls += " full";
            return (
              <button key={ds} className={cls} style={{ "--pc": color || "transparent" }} onClick={() => openDay(ds)} aria-label={`${longD(ds)}${label ? ": " + label : ""}`}>
                <span className="cell-top"><b>{parse(ds).getDate()}</b>{full && e.day ? <span className="cell-check"><Icon d={I.check} size={12} /></span> : null}</span>
                {e.day && <span className="cell-phase">{PH[e.day.phase].short}</span>}
                <span className="cell-label">{label}</span>
                {s.n > 0 && e.day && <span className="cell-bar"><i style={{ width: `${(s.d / s.n) * 100}%` }} /></span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------- OVERVIEW ---------------- */
function OverviewView({ ctx }) {
  const { S } = ctx;
  const hours = Math.round(PLAN.length * 2 * 2.5);
  return (
    <div className="view overview">
      <PageHead kicker={`${nice(START)} to ${nice(S.end)} · ${PLAN.length} study days · about ${hours} hours of deep work`} title="Overview" />
      <article className="card ov-card">
        <section className="ov-sec">
          <h2>What this course is</h2>
          <p>{INTRO}</p>
        </section>
        <section className="ov-sec">
          <h2>What you're studying</h2>
          <ol className="ov-phases">
            {PHASES.map((ph) => {
              const [a, b] = phaseRange(S, ph);
              return (
                <li key={ph.id} style={{ "--pc": ph.color }}>
                  <div className="ov-ph-head"><Dot color={ph.color} /><b>{ph.name}</b><span className="mut small">{nice(a)} – {nice(b)}</span></div>
                  <p>{PHASE_PLAIN[ph.id] || ph.goal}</p>
                </li>
              );
            })}
          </ol>
        </section>
        {SECTIONS.map((sec) => (
          <section key={sec.h} className="ov-sec">
            <h2>{sec.h}</h2>
            {(sec.p || []).map((t, i) => <p key={i}>{t}</p>)}
            {sec.list && <ul className="ov-list">{sec.list.map((t, i) => <li key={i}>{t}</li>)}</ul>}
          </section>
        ))}
      </article>
    </div>
  );
}

/* ---------------- ROADMAP ---------------- */
function RoadmapView({ ctx }) {
  const { data, S, td, openDay, total } = ctx;
  const span = daysBetween(START, S.end) + 1;
  const pos = (ds) => (daysBetween(START, ds) / span) * 100;
  const months = [];
  { let d = new Date(parse(START).getFullYear(), parse(START).getMonth(), 1); const endD = parse(S.end); while (d <= endD) { months.push(new Date(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); } }
  const todayPos = td >= START && td <= S.end ? pos(td) : null;
  return (
    <div className="view">
      <PageHead kicker={`${PLAN.length} study days · ${Math.round(total.v * 100)}% done`} title="Roadmap" />
      <div className="card gantt-card">
        <div className="gantt">
          <div className="g-label g-head" />
          <div className="g-track g-months">
            {months.map((md) => {
              const ds = `${md.getFullYear()}-${String(md.getMonth() + 1).padStart(2, "0")}-01`;
              const left = Math.max(0, pos(ds));
              return <span key={ds} style={{ left: `${left}%` }}>{MON[md.getMonth()]}</span>;
            })}
          </div>
          {TRIPS.map((t) => (
            <Row key={t.label} label={<><Icon d={I.plane} size={14} />{t.label}</>} sub={`${nice(t.start)} – ${nice(t.end)}`} todayPos={todayPos}>
              <div className="g-bar trip" style={{ left: `${pos(t.start)}%`, width: `${((daysBetween(t.start, t.end) + 1) / span) * 100}%` }} />
            </Row>
          ))}
          {PHASES.map((ph) => {
            const [a, b] = phaseRange(S, ph), pd = phaseDone(data, ph);
            return (
              <Row key={ph.id} label={<><Dot color={ph.color} />{ph.short}</>} sub={`${nice(a)} – ${nice(b)}`} todayPos={todayPos} onClick={() => openDay(a)}>
                <div className="g-bar" style={{ left: `${pos(a)}%`, width: `${((daysBetween(a, b) + 1) / span) * 100}%`, "--pc": ph.color }} title={`${ph.name}: ${nice(a)} to ${nice(b)}`}>
                  <i style={{ width: `${pd.v * 100}%` }} />
                </div>
              </Row>
            );
          })}
        </div>
      </div>

      <section className="phase-grid">
        {PHASES.map((ph) => {
          const [a, b] = phaseRange(S, ph), pd = phaseDone(data, ph);
          const cur = a <= td && td <= b;
          return (
            <article key={ph.id} className={`card phase ${cur ? "cur" : ""}`} style={{ "--pc": ph.color }}>
              <div className="phase-head">
                <div>
                  <div className="phase-title"><Dot color={ph.color} />{ph.name}</div>
                  <div className="mut small">{nice(a)} – {nice(b)} · {ph.days.length} study days</div>
                </div>
                <div className="phase-pct">{Math.round(pd.v * 100)}%</div>
              </div>
              <p className="phase-goal">{ph.goal}</p>
              <Bar value={pd.v} color={ph.color} h={6} />
              <ul className="steps">
                {ph.steps.map(([k, title, n]) => {
                  const st = STEP[ph.id + "." + k]; const d = st.ids.filter((id) => data.done[id]).length;
                  const dayId = PLAN.find((pd2) => pd2.deep.some((x) => st.ids.includes(x.id)))?.id;
                  return (
                    <li key={k} className={d === n ? "ok" : d ? "part" : ""}>
                      <span className="st-ic">{d === n ? <Icon d={I.check} size={12} /> : null}</span>
                      <button className="st-title" onClick={() => dayId && openDay(S.dateOf[dayId])}>{title}</button>
                      <span className="st-n">{d}/{n}</span>
                    </li>
                  );
                })}
              </ul>
              <Links keys={ph.links} />
            </article>
          );
        })}
      </section>
    </div>
  );
}
function Row({ label, sub, children, todayPos, onClick }) {
  return (
    <>
      <button className="g-label" onClick={onClick} disabled={!onClick}><span className="g-name">{label}</span><small>{sub}</small></button>
      <div className="g-track">
        {children}
        {todayPos != null && <span className="g-today" style={{ left: `${todayPos}%` }} />}
      </div>
    </>
  );
}

/* ---------------- SETTINGS ---------------- */
function Settings({ ctx, theme, setTheme, close }) {
  const { data, R } = ctx;
  const rest = Array.isArray(data.settings.restDays) ? data.settings.restDays : [0];
  const fileRef = useRef();
  const [msg, setMsg] = useState("");
  useEffect(() => { const on = (e) => e.key === "Escape" && close(); addEventListener("keydown", on); return () => removeEventListener("keydown", on); }, [close]);
  const offDays = Object.entries(data.days).filter(([, v]) => v.state === "off").map(([k]) => k).sort();
  return (
    <div className="drawer-wrap" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="drawer" role="dialog" aria-modal="true" aria-label="Settings">
        <div className="drawer-head"><h2>Settings</h2><button className="sq" onClick={close} aria-label="Close settings"><Icon d={I.x} /></button></div>

        <section>
          <h3>Study day</h3>
          <label className="row-field"><span>Start time</span><input type="time" value={data.settings.start || "08:30"} onChange={(e) => e.target.value && R.setSettings({ start: e.target.value })} /></label>
          <div className="row-field col">
            <span>Rest days</span>
            <div className="wd-pick">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                <button key={d} aria-pressed={rest.includes(d)} onClick={() => R.setSettings({ restDays: rest.includes(d) ? rest.filter((x) => x !== d) : [...rest, d] })}>{WD[d]}</button>
              ))}
            </div>
            <small className="mut">Changing rest days reflows the whole plan.</small>
          </div>
        </section>

        <section>
          <h3>Appearance</h3>
          <div className="seg">
            <button aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}><Icon d={I.moon} size={15} /> Dark</button>
            <button aria-pressed={theme === "light"} onClick={() => setTheme("light")}><Icon d={I.sun} size={15} /> Light</button>
          </div>
        </section>

        <section>
          <h3>Days off you've taken</h3>
          {offDays.length ? (
            <ul className="off-list">{offDays.map((d) => <li key={d}><span>{longD(d)}</span><button className="linkish" onClick={() => R.setDay(d, { state: null })}>Undo</button></li>)}</ul>
          ) : <p className="mut">None yet.</p>}
        </section>

        <section>
          <h3>Backup</h3>
          <p className="mut">Progress lives in this browser. Download a backup now and then, or to move to another browser.</p>
          <div className="btn-row">
            <button className="btn" onClick={R.exportData}>Download backup</button>
            <button className="btn" onClick={() => fileRef.current?.click()}>Restore from backup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={async (e) => {
              const f = e.target.files?.[0]; if (!f) return;
              try { await R.importData(f); setMsg("Backup restored."); } catch { setMsg("That file isn't a roadmap backup."); }
              e.target.value = "";
            }} />
          </div>
          {msg && <p className="mut">{msg}</p>}
        </section>
      </div>
    </div>
  );
}
