/* =====================================================================
   PLAN DATA — the whole schedule lives here.
   To change the plan, edit this file and rebuild (npm run build).
   Ticked progress is saved against item ids, so keep step keys stable.
   When the plan changes, update src/overview.js to match.
   ===================================================================== */

export const START = "2026-12-17";

/* Days that are off by default (trips, holidays). The "Can't make today"
   button adds more in the browser. Format: "YYYY-MM-DD": "reason". */
export const DAYS_OFF = {};

export const LINKS = {
  introyt: ["Introduction to PyTorch videos", "https://docs.pytorch.org/tutorials/beginner/introyt.html"],
  raschka: ["PyTorch in One Hour", "https://www.sebastianraschka.com/teaching/pytorch-1h"],
  gpt: ["Let's build GPT (video)", "https://www.youtube.com/watch?v=kCc8FmEb1nY"],
  cs336: ["CS336 course site", "https://cs336.stanford.edu"],
  gh: ["Assignments on GitHub", "https://github.com/stanford-cs336"],
  timm: ["Andy Timm's CS336 review", "https://andytimm.github.io/posts/cs336/cs336_review.html"],
  rlhf: ["The RLHF Book", "https://rlhfbook.com/"],
  scale: ["How to Scale Your Model", "https://jax-ml.github.io/scaling-book"],
  ultra: ["Ultra-Scale Playbook", "https://huggingface.co/spaces/nanotron/ultrascale-playbook?section=high_level_overview"],
  gpumode: ["GPU MODE lectures", "https://github.com/gpu-mode/lectures"],
  nanochat: ["nanochat", "https://github.com/karpathy/nanochat"],
  verifiers: ["verifiers", "https://github.com/PrimeIntellect-ai/verifiers"],
  envhub: ["Environments Hub overview", "https://huggingface.co/blog/anakin87/environments-hub"],
  himl: ["Hello Interview ML system design", "https://hellointerview.com/learn/ml-system-design/"],
};

/* Each step: [key, title, blocks, detail, links]. A block is one 2.5 h
   deep-work session; a study day has two. */
export const PHASES = [
  { id: "warm", name: "PyTorch warm-up", short: "Warm-up", color: "#5cc8ff", sd: "hi", drill: false,
    goal: "Get fluent enough in PyTorch that Assignment 1 is about ideas, not syntax.",
    links: ["introyt", "raschka", "gpt"], steps: [
    ["introyt", "PyTorch's Introduction to PyTorch video series, coding along", 2, "Tensors, autograd, nn.Module and a training loop. Type every example yourself.", ["introyt"]],
    ["raschka", "Raschka's PyTorch in One Hour, typed out and run", 1, "Work through the whole page in a notebook.", ["raschka"]],
    ["layers", "Your own Linear and Embedding layers from nn.Parameter", 1, "Use einsum, no nn.Linear or nn.Embedding. Assignment 1 asks for exactly this.", ["raschka"]],
    ["gpt", "Karpathy's \"Let's build GPT\", coding along", 2, "Code along rather than just watching: pause, type, run. Get your copy training by the end.", ["gpt"]],
  ]},
  { id: "a1", name: "CS336 Assignment 1: basics", short: "A1 Basics", color: "#9d8cff", sd: "hi", drill: true,
    goal: "Tokenizer, transformer, optimizer and training loop from scratch, then train a small model.",
    links: ["cs336", "gh", "nanochat"], steps: [
    ["setup", "Read the Assignment 1 handout, set up the repo and run the tests", 1, "Note every function the tests expect before writing code.", ["gh"]],
    ["bpe", "BPE tokenizer training: pre-tokenization and merges", 3, "Plain Python first, then make it fast enough for the full dataset."],
    ["bpe-run", "Train BPE on TinyStories and the OpenWebText sample, profile and speed up", 2, ""],
    ["tok", "Tokenizer encode and decode, special tokens, streaming encode", 1, ""],
    ["lin", "Linear and Embedding from nn.Parameter, plus RMSNorm", 1, ""],
    ["ffn", "SwiGLU feed-forward and RoPE", 1, ""],
    ["attn", "Softmax, scaled dot-product attention, causal multi-head self-attention", 2, ""],
    ["lm", "Transformer block and full Transformer LM, passing the tests", 1, ""],
    ["acct", "Resource accounting: FLOPs and memory for GPT-2 sizes", 1, ""],
    ["opt", "Cross-entropy, AdamW, cosine LR schedule, gradient clipping", 2, ""],
    ["loop", "Data loader, checkpointing and the training loop", 2, ""],
    ["decode", "Decoding with temperature and top-p", 1, ""],
    ["train", "Train on TinyStories and tune learning rate and batch size", 3, "Rent a GPU here if your Mac is too slow."],
    ["ablate", "Ablations from the handout", 2, "Norm placement, position embeddings, activation choice."],
    ["owt", "OpenWebText run and leaderboard attempt, short write-up", 1, ""],
  ]},
  { id: "a2", name: "CS336 Assignment 2: systems", short: "A2 Systems", color: "#ff7eb6", sd: "classic", drill: true,
    goal: "Profiling, a Triton FlashAttention-2 kernel and distributed training.",
    links: ["cs336", "gh", "gpumode", "ultra"], steps: [
    ["setup", "Read the handout, set up, CS336 lectures on GPUs and kernels", 2, "", ["cs336", "gpumode"]],
    ["bench", "Benchmark and profile your Assignment 1 model", 2, "Timing first, then a profiler trace. Find where the time goes."],
    ["mp", "Mixed precision and memory profiling", 2, ""],
    ["fa-pt", "FlashAttention-2 forward in plain PyTorch", 2, ""],
    ["fa-tr", "FlashAttention-2 forward in Triton", 3, ""],
    ["fa-bw", "FlashAttention-2 backward and benchmark against PyTorch attention", 2, ""],
    ["par", "CS336 lectures on parallelism, Ultra-Scale Playbook", 2, "", ["cs336", "ultra"]],
    ["ddp", "Distributed data parallel: naive all-reduce, then overlapped and bucketed", 4, ""],
    ["shard", "Optimizer state sharding", 2, ""],
    ["wr", "Benchmarks and write-up", 1, ""],
    ["pub", "Publish Assignments 1 and 2 on GitHub with short write-ups", 2, "Profiling and FlashAttention results make the best systems evidence."],
  ]},
  { id: "a3", name: "CS336 Assignment 3: scaling", short: "A3 Scaling", color: "#ffa45c", sd: "mix", drill: true,
    goal: "Scaling laws: fit curves and run your own small sweep.",
    links: ["cs336", "gh", "scale"], steps: [
    ["lec", "CS336 lectures on scaling laws", 2, "", ["cs336"]],
    ["fit", "Read the handout and fit IsoFLOPs curves to the given data", 2, "The training API is for enrolled students only, so do the parts you can."],
    ["plan", "Plan your own small scaling sweep with your Assignment 1 model", 1, ""],
    ["sweep", "Run the sweep on a rented GPU", 4, ""],
    ["curves", "Fit and plot scaling curves, predict the best model size", 2, ""],
    ["wr", "Write-up", 1, ""],
  ]},
  { id: "a4", name: "CS336 Assignment 4: data", short: "A4 Data", color: "#f5d547", sd: "mix", drill: true,
    goal: "Turn raw Common Crawl into training data: filtering, quality and dedup.",
    links: ["cs336", "gh"], steps: [
    ["lec", "CS336 lectures on data", 2, "", ["cs336"]],
    ["cc", "Read the handout, explore Common Crawl files and text extraction", 2, ""],
    ["filt", "Language ID, PII masking and harmful-content filters", 2, ""],
    ["qual", "Quality classifier", 2, ""],
    ["dedup", "Exact and MinHash near-duplicate removal", 2, ""],
    ["wr", "Build the filtered dataset, train and compare, write-up", 2, "The leaderboard starter files are enrolled-only, so compare against your own baseline."],
  ]},
  { id: "a5", name: "CS336 Assignment 5: alignment and RL", short: "A5 RL", color: "#4fe0a5", sd: "mix", drill: true,
    goal: "SFT, expert iteration and GRPO for math reasoning.",
    links: ["cs336", "gh", "rlhf"], steps: [
    ["lec", "CS336 lectures on alignment and RL", 3, "", ["cs336"]],
    ["data", "Read the handout, set up OpenR1-Math-220k in place of MATH and clean it", 2, "The MATH dataset was taken down."],
    ["base", "Zero-shot baseline eval with vLLM", 2, ""],
    ["sft", "SFT on reasoning traces", 4, ""],
    ["ei", "Expert iteration", 2, ""],
    ["grpo", "Policy gradient basics and a GRPO implementation", 4, ""],
    ["runs", "GRPO training runs and ablations", 4, ""],
    ["book", "RLHF Book chapters on SFT, DPO and policy gradients", 2, "", ["rlhf"]],
    ["wr", "Write-up and publish", 1, ""],
  ]},
  { id: "buf", name: "Buffer and serving prep", short: "Buffer", color: "#9aa7ba", sd: "mock", drill: true,
    goal: "Catch up, then read how vLLM serves models before building your own engine.",
    links: ["scale", "nanochat"], steps: [
    ["catch", "Catch up on any assignment that ran long", 6, "If nothing ran long, start Project A early."],
    ["paged", "Read the vLLM PagedAttention paper", 2, ""],
    ["vllm", "Read vLLM's scheduler source", 3, ""],
    ["planA", "Plan Project A: model, GPU and metrics", 1, ""],
  ]},
  { id: "pa", name: "Project A: inference engine in Python", short: "Inference engine", color: "#5b9dff", sd: "mix", drill: true,
    goal: "KV cache, streaming, continuous batching and paged KV cache, benchmarked against vLLM.",
    links: ["nanochat", "scale"], steps: [
    ["load", "Load a 0.5B to 1.5B open model into your own code and match Hugging Face outputs", 3, ""],
    ["naive", "Naive generation loop and baseline numbers", 2, ""],
    ["kv", "KV cache", 4, ""],
    ["stream", "Streaming responses over HTTP", 3, ""],
    ["batch", "Continuous batching scheduler", 8, "This is the heart of the project."],
    ["paged", "Paged KV cache", 6, "Stretch goal if time runs short."],
    ["harness", "Benchmark harness: tokens per second, p50 and p99 latency at several concurrency levels", 3, ""],
    ["vllm", "Run the same benchmarks on vLLM on the same GPU", 2, ""],
    ["prof", "Profile where the time goes", 2, ""],
    ["wr", "Write-up and README with graphs", 3, "Explaining the gap to vLLM matters more than beating it."],
  ]},
  { id: "pb", name: "Project B: RL on Rust coding tasks", short: "RL on Rust", color: "#ff6b6b", sd: "mix", drill: true,
    goal: "A verifiers environment with cargo test as the reward, SFT baseline, then GRPO.",
    links: ["verifiers", "envhub", "rlhf"], steps: [
    ["tasks", "Collect about 200 Rust coding tasks with tests", 4, ""],
    ["env", "Build the verifiers environment: compile and cargo test as the reward", 4, "", ["verifiers"]],
    ["base", "Baseline eval of the small model on held-out tasks", 2, ""],
    ["sft", "SFT baseline", 3, ""],
    ["grpo", "GRPO runs", 6, ""],
    ["eval", "Held-out eval and before-and-after table", 2, ""],
    ["pub", "Publish to Hugging Face and the Environments Hub", 1, "", ["envhub"]],
    ["wr", "Write-up", 2, ""],
  ]},
  { id: "pr", name: "Project A2: Rust serving layer", short: "Rust port", color: "#e58bff", sd: "mix", drill: true,
    goal: "Port the scheduler, batching and HTTP layer to Rust, then land an open-source PR.",
    links: [], steps: [
    ["design", "Design the port: scheduler, batching and HTTP in Rust; model calls through Candle or a PyTorch worker", 2, ""],
    ["http", "Rust HTTP server with streaming", 3, ""],
    ["queue", "Request queue and scheduler", 5, ""],
    ["batch", "Continuous batching in Rust", 5, ""],
    ["model", "Model calls through Candle or a PyTorch worker", 3, ""],
    ["bench", "Benchmark against your Python version", 2, ""],
    ["wr", "Second write-up: what Rust bought you", 2, ""],
    ["oss", "Open-source PR: find an issue in vLLM, SGLang, Candle or mistral.rs", 2, ""],
  ]},
];

/* Dates pinned to the calendar. replace: the whole day. extra: added items. */
const TRIP = "Poland trip";
export const PINS = {
  "2026-12-19": { extra: [{ id: "pin.dl", title: "Download CS336 lectures 1 to 3 for the flight", m: 15, links: ["cs336"] }] },
  "2026-12-20": { replace: true, label: TRIP, items: [{ id: "pl.l1", title: "CS336 lecture 1, on the flight", m: 90, links: ["cs336"] }] },
  "2026-12-21": { replace: true, label: TRIP, items: [{ id: "pl.r12", title: "RLHF Book chapters 1 and 2", m: 75, links: ["rlhf"] }, { id: "pl.py21", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-22": { replace: true, label: TRIP, items: [{ id: "pl.l2", title: "CS336 lecture 2", m: 90, links: ["cs336"] }, { id: "pl.py22", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-23": { replace: true, label: TRIP, items: [{ id: "pl.r34", title: "RLHF Book chapters 3 and 4", m: 75, links: ["rlhf"] }, { id: "pl.py23", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-24": { replace: true, label: "Christmas Eve", items: [] },
  "2026-12-25": { replace: true, label: "Christmas", items: [] },
  "2026-12-26": { replace: true, label: TRIP, items: [{ id: "pl.l3", title: "CS336 lecture 3", m: 90, links: ["cs336"] }, { id: "pl.py26", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-27": { replace: true, label: TRIP, items: [{ id: "pl.r56", title: "RLHF Book chapters 5 and 6, on the flight home", m: 75, links: ["rlhf"] }] },
};
export const TRIPS = [{ label: "Poland", start: "2026-12-20", end: "2026-12-27" }];

const PATTERNS = ["Arrays and hashing", "Two pointers", "Sliding window", "Stack", "Binary search", "Linked list", "Trees", "Tries", "Heap and priority queue", "Backtracking", "Graphs", "Advanced graphs", "1-D dynamic programming", "2-D dynamic programming", "Greedy", "Intervals", "Math and geometry", "Bit manipulation"];
const DRILLS = ["Numerically stable softmax", "Cross-entropy loss from logits", "Layer norm and RMSNorm", "Scaled dot-product attention", "Causal multi-head attention with a mask", "A KV cache for one attention layer", "Top-k and top-p sampling", "A LoRA layer", "One AdamW step by hand", "Rotary position embeddings", "One BPE merge step", "SwiGLU feed-forward", "Cosine LR schedule with warmup", "Gradient clipping by global norm", "Greedy decoding loop with a KV cache", "Embedding lookup and its gradient"];
const ML_SD = ["an LLM inference service", "a training data pipeline", "an eval harness", "a GPU scheduler for many training jobs", "a multi-tenant serving platform with autoscaling", "an RL rollout system", "batch inference over a large dataset", "a checkpointing system for long training runs"];
const SD = ["a rate limiter", "a distributed job scheduler", "a key-value store", "a chat system", "a news feed", "a web crawler", "a notification service", "a metrics and logging pipeline", "a URL shortener", "a ride-sharing dispatch service"];

/* ===================== END OF PLAN DATA ===================== */

export const DUR = { deep: 150, code: 50, drill: 30, sd: 45, lunch: 60, gap: 10 };
export const KIND = {
  code: { label: "Coding problem", color: "#5cc8ff" },
  deep: { label: "Deep work", color: null },
  drill: { label: "ML drill", color: "#4fe0a5" },
  sd: { label: "System design", color: "#ffa45c" },
  read: { label: "Reading", color: "#9d8cff" },
  review: { label: "Weekly review", color: "#9aa7ba" },
  extra: { label: "To do", color: "#f5d547" },
  break: { label: "Break", color: null },
};

/* ---------- dates ---------- */
const pad = (n) => String(n).padStart(2, "0");
export const fmt = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
export const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
export const addD = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return fmt(d); };
export const todayS = () => fmt(new Date());
export const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const nice = (s) => { const d = parse(s); return MON[d.getMonth()] + " " + d.getDate(); };
export const longD = (s) => { const d = parse(s); return WDL[d.getDay()] + ", " + MONL[d.getMonth()] + " " + d.getDate(); };
export const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
export const weekStart = (ds) => { const d = parse(ds); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return fmt(d); };
export const hm = (m) => { const h = Math.floor(m / 60), r = m % 60; return h ? (r ? `${h}h ${r}m` : `${h}h`) : `${r}m`; };
export const clock = (mins) => { let h = Math.floor(mins / 60) % 24; const m = mins % 60; const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${h}:${pad(m)} ${ap}`; };
export const clockShort = (mins) => { let h = Math.floor(mins / 60) % 24; const m = mins % 60; h = h % 12 || 12; return m ? `${h}:${pad(m)}` : `${h}`; };

/* ---------- expand phases into study days ---------- */
export const PH = {};
PHASES.forEach((p, i) => { p.i = i; PH[p.id] = p; });
export const PLAN = [];
export const STEP = {};
(() => {
  let g = 0, hi = 0, sdc = 0, mlc = 0, dc = 0;
  for (const ph of PHASES) {
    const blocks = [];
    ph.items = [];
    for (const [key, title, n, detail, links] of ph.steps) {
      const sid = ph.id + "." + key;
      STEP[sid] = { ph: ph.id, title, n, ids: [] };
      for (let k = 1; k <= n; k++) {
        const id = n > 1 ? sid + "." + k : sid;
        STEP[sid].ids.push(id);
        blocks.push({ id, title, part: n > 1 ? `Part ${k} of ${n}` : "", detail, links: links || ph.links.slice(0, 2), kind: "deep", m: DUR.deep, step: sid, phase: ph.id });
      }
    }
    for (let j = 0; j < blocks.length; j += 2) {
      const n = j / 2 + 1;
      const id = ph.id + ".d" + pad(n);
      const day = { id, phase: ph.id, n, g: g++, deep: blocks.slice(j, j + 2) };
      day.code = { id: id + ".code", kind: "code", m: DUR.code, pat: PATTERNS[day.g % PATTERNS.length] };
      if (ph.drill) day.drill = { id: id + ".drill", kind: "drill", m: DUR.drill, title: DRILLS[dc++ % DRILLS.length], detail: "From scratch in PyTorch or NumPy. No references for the first 20 minutes." };
      let sd;
      if (ph.sd === "hi" && hi < 14) { hi++; sd = { title: `Hello Interview plan, session ${hi} of 14`, detail: "Follow the two-week system design plan." }; }
      else if (ph.sd === "mock") sd = { title: "Mock interview", detail: "Alternate coding and system design. Record yourself or use a partner.", m: 60 };
      else if (ph.sd === "mix" && day.g % 2 === 0) sd = { title: "ML system design: " + ML_SD[mlc++ % ML_SD.length], detail: "Sketch it for 30 minutes, then check against How to Scale Your Model.", links: ["scale", "himl"] };
      else sd = { title: "Design " + SD[sdc++ % SD.length], detail: "Requirements, API, data model, scale, failure modes." };
      day.sd = Object.assign({ id: id + ".sd", kind: "sd", m: DUR.sd }, sd);
      day.all = [day.code, ...day.deep, day.drill, day.sd].filter(Boolean);
      ph.items.push(...day.all.map((x) => x.id));
      PLAN.push(day);
    }
    ph.days = PLAN.filter((d) => d.phase === ph.id);
  }
})();
export const ALL_PLAN_IDS = PLAN.flatMap((d) => d.all.map((x) => x.id));
export const ITEM_MIN = {};
PLAN.forEach((d) => d.all.forEach((x) => { ITEM_MIN[x.id] = x.m; }));
Object.values(PINS).forEach((p) => [...(p.items || []), ...(p.extra || [])].forEach((x) => { ITEM_MIN[x.id] = x.m; }));

/* ---------- schedule: map plan days onto dates ---------- */
export function schedule(days, settings) {
  const rest = Array.isArray(settings.restDays) ? settings.restDays : [0];
  const sched = {}, dateOf = {};
  let i = 0, ds = START, end = START, guard = 0;
  while (i < PLAN.length && guard++ < 2000) {
    const st = days[ds]?.state ?? (DAYS_OFF[ds] ? "off" : undefined);
    const pin = PINS[ds], dow = parse(ds).getDay();
    if (st === "off") sched[ds] = { off: true, reason: days[ds]?.state === "off" ? "" : DAYS_OFF[ds] };
    else if (pin && pin.replace) sched[ds] = { pin };
    else if (rest.includes(dow) && st !== "work") sched[ds] = { rest: true };
    else { sched[ds] = { day: PLAN[i] }; dateOf[PLAN[i].id] = ds; i++; }
    if (pin && pin.extra && !sched[ds].off) sched[ds].extra = pin.extra;
    end = ds; ds = addD(ds, 1);
  }
  return { sched, dateOf, end };
}

export function entryOf(S, ds) {
  return S.sched[ds] || (ds < START ? { before: true } : { after: true });
}

export function itemsFor(S, ds, settings) {
  const e = entryOf(S, ds);
  let L = [];
  if (e.pin) L = e.pin.items.map((x) => ({ ...x, kind: x.kind || "read" }));
  else if (e.rest) L = [{ id: "rev." + ds, title: "Weekly review", detail: "Look back at the week, note what slipped, and move days if you need to.", m: 30, kind: "review" }];
  else if (e.day) {
    const p = e.day, fri = parse(ds).getDay() === 5;
    L.push({ ...p.code, title: (fri ? "Rust" : "Python") + ": " + p.code.pat, detail: fri ? "Your one Rust day a week, to stay sharp." : "A NeetCode 150 problem in this pattern." });
    L.push(p.deep[0]);
    if (p.deep[1]) { L.push({ id: null, title: "Lunch", m: DUR.lunch, kind: "break" }); L.push(p.deep[1]); }
    if (p.drill) L.push(p.drill);
    L.push(p.sd);
  }
  if (e.extra) L = L.concat(e.extra.map((x) => ({ ...x, kind: "extra" })));
  if (e.day) {
    const [h, m] = (settings.start || "08:30").split(":").map(Number);
    let t = (h || 0) * 60 + (m || 0);
    L = L.map((x) => { const o = { ...x, s: t }; t += x.m + (x.kind === "break" ? 0 : DUR.gap); return o; });
  }
  return L;
}
export const countable = (L) => L.filter((x) => x.id && !x.opt);
export const phaseColor = (id) => PH[id]?.color || "#9aa7ba";
export const linkOf = (k) => LINKS[k];
