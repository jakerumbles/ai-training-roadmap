/* =====================================================================
   PLAN DATA — the whole schedule lives here.
   To change the plan, edit this file and rebuild (npm run build).
   Ticked progress is saved against item ids, so keep step keys stable.
   When the plan changes, update src/overview.js to match.
   ===================================================================== */

export const START = "2026-12-17";

/* Days that are off by default (trips, holidays). The "Can't make today"
   button adds more in the browser. Format: "YYYY-MM-DD": "reason".
   A day off here and the same day off in the browser count once. */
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
    ["lh", "Finish LearnHarness: Linear Algebra for LLMs", 2, "Pick up at matrix as a map between spaces and shapes. Then dot product as similarity, softmax, matrix times matrix and transpose, token ID to embedding, attention with Q, K and V, nonlinearity, the transformer block, unembedding and the full forward pass. Reread anything new before moving on.", []],
    ["introyt", "PyTorch's Introduction to PyTorch video series, coding along", 2, "Tensors, autograd, nn.Module and a training loop. Type every example yourself.", ["introyt"]],
    ["raschka", "Raschka's PyTorch in One Hour, typed out and run", 1, "Work through the whole page in a notebook.", ["raschka"]],
    ["layers", "Your own Linear and Embedding layers from nn.Parameter", 1, "Use einsum, no nn.Linear or nn.Embedding. Assignment 1 asks for exactly this.", ["raschka"]],
    ["gpt", "Karpathy's \"Let's build GPT\", coding along", 2, "Code along rather than just watching: pause, type, run. Get your copy training by the end.", ["gpt"]],
  ]},
  { id: "a1", name: "CS336 Assignment 1: basics", short: "A1 Basics", color: "#9d8cff", sd: "hi", drill: true,
    goal: "Tokenizer, transformer, optimizer and training loop from scratch, then train a small model.",
    links: ["cs336", "gh", "nanochat"], steps: [
    ["setup", "Read the Assignment 1 handout, set up the repo and run the tests", 2, "The handout is long, so read it properly first. Note every function the tests expect before writing code.", ["gh"]],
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
    ["setup", "Read the handout, set up, CS336 lectures on GPUs and kernels", 3, "", ["cs336", "gpumode"]],
    ["bench", "Benchmark and profile your Assignment 1 model", 2, "Timing first, then a profiler trace. Find where the time goes."],
    ["mp", "Mixed precision and memory profiling", 2, ""],
    ["fa-pt", "FlashAttention-2 forward in plain PyTorch", 2, ""],
    ["fa-tr", "FlashAttention-2 forward in Triton", 3, ""],
    ["fa-bw", "FlashAttention-2 backward and benchmark against PyTorch attention", 2, ""],
    ["par", "CS336 lectures on parallelism, Ultra-Scale Playbook", 3, "", ["cs336", "ultra"]],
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
const PRE = "Before the trip";
export const PINS = {
  "2026-12-17": { replace: true, label: PRE, items: [
    { id: "pre.dml1268", title: "Deep-ML: Tensor Puzzle, Ones Vector from First Principles", detail: "Your first problem in the Becoming an ML Engineer collection.", m: 30, kind: "drill", links: [["Open on Deep-ML", "https://www.deep-ml.com/problems/1268"]] },
    { id: "pre.lh17", title: "LearnHarness, Linear Algebra for LLMs: vectors, scaling, adding and weighted sums", m: 60, kind: "read" },
  ] },
  "2026-12-18": { replace: true, label: PRE, items: [
    { id: "pre.lh18", title: "LearnHarness, Linear Algebra for LLMs: dot product and matrix times vector", m: 60, kind: "read" },
  ] },
  "2026-12-19": { replace: true, label: PRE, items: [{ id: "pin.dl", title: "Download CS336 lectures 1 to 3 for the flight", m: 15, links: ["cs336"], kind: "extra" }] },
  "2026-12-20": { replace: true, label: TRIP, items: [{ id: "pl.l1", title: "CS336 lecture 1, on the flight", m: 90, links: ["cs336"] }] },
  "2026-12-21": { replace: true, label: TRIP, items: [{ id: "pl.r12", title: "RLHF Book chapters 1 and 2", m: 120, links: ["rlhf"] }, { id: "pl.py21", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-22": { replace: true, label: TRIP, items: [{ id: "pl.l2", title: "CS336 lecture 2", m: 90, links: ["cs336"] }, { id: "pl.py22", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-23": { replace: true, label: TRIP, items: [{ id: "pl.r34", title: "RLHF Book chapters 3 and 4", m: 120, links: ["rlhf"] }, { id: "pl.py23", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-24": { replace: true, label: "Christmas Eve", items: [] },
  "2026-12-25": { replace: true, label: "Christmas", items: [] },
  "2026-12-26": { replace: true, label: TRIP, items: [{ id: "pl.l3", title: "CS336 lecture 3", m: 90, links: ["cs336"] }, { id: "pl.py26", title: "One Python problem", m: 45, opt: true, kind: "code" }] },
  "2026-12-27": { replace: true, label: TRIP, items: [{ id: "pl.r56", title: "RLHF Book chapters 5 and 6, on the flight home", m: 120, links: ["rlhf"] }] },
};
/* Work you did before the plan started, ticked for you the first time the
   site loads. Unticking one sticks. */
export const PRE_DONE = { "pre.dml1268": "2026-12-17", "pre.lh17": "2026-12-17", "pre.lh18": "2026-12-18" };
export const TRIPS = [{ label: "Poland", start: "2026-12-20", end: "2026-12-27" }];

const PATTERNS = ["Arrays and hashing", "Two pointers", "Sliding window", "Stack", "Binary search", "Linked list", "Trees", "Tries", "Heap and priority queue", "Backtracking", "Graphs", "Advanced graphs", "1-D dynamic programming", "2-D dynamic programming", "Greedy", "Intervals", "Math and geometry", "Bit manipulation"];
const DRILLS = ["Numerically stable softmax", "Cross-entropy loss from logits", "Layer norm and RMSNorm", "Scaled dot-product attention", "Causal multi-head attention with a mask", "A KV cache for one attention layer", "Top-k and top-p sampling", "A LoRA layer", "One AdamW step by hand", "Rotary position embeddings", "One BPE merge step", "SwiGLU feed-forward", "Cosine LR schedule with warmup", "Gradient clipping by global norm", "Greedy decoding loop with a KV cache", "Embedding lookup and its gradient"];
const ML_SD = ["an LLM inference service", "a training data pipeline", "an eval harness", "a GPU scheduler for many training jobs", "a multi-tenant serving platform with autoscaling", "an RL rollout system", "batch inference over a large dataset", "a checkpointing system for long training runs"];
const SD = ["a rate limiter", "a distributed job scheduler", "a key-value store", "a chat system", "a news feed", "a web crawler", "a notification service", "a metrics and logging pipeline", "a URL shortener", "a ride-sharing dispatch service"];

/* NeetCode 150, in NeetCode's own order within each pattern. Each entry:
   [problem, NeetCode page slug, difficulty E/M/H]. Coding slots take the
   next problem in that day's pattern; trip days get leftovers. */
export const NEETCODE = {
  "Arrays and hashing": [["Contains Duplicate", "duplicate-integer", "E"], ["Valid Anagram", "is-anagram", "E"], ["Two Sum", "two-integer-sum", "E"], ["Group Anagrams", "anagram-groups", "M"], ["Top K Frequent Elements", "top-k-elements-in-list", "M"], ["Encode and Decode Strings", "string-encode-and-decode", "M"], ["Product of Array Except Self", "products-of-array-discluding-self", "M"], ["Valid Sudoku", "valid-sudoku", "M"], ["Longest Consecutive Sequence", "longest-consecutive-sequence", "M"]],
  "Two pointers": [["Valid Palindrome", "is-palindrome", "E"], ["Two Sum II Input Array Is Sorted", "two-integer-sum-ii", "M"], ["3Sum", "three-integer-sum", "M"], ["Container With Most Water", "max-water-container", "M"], ["Trapping Rain Water", "trapping-rain-water", "H"]],
  "Sliding window": [["Best Time to Buy and Sell Stock", "buy-and-sell-crypto", "E"], ["Longest Substring Without Repeating Characters", "longest-substring-without-duplicates", "M"], ["Longest Repeating Character Replacement", "longest-repeating-substring-with-replacement", "M"], ["Permutation in String", "permutation-string", "M"], ["Minimum Window Substring", "minimum-window-with-characters", "H"], ["Sliding Window Maximum", "sliding-window-maximum", "H"]],
  "Stack": [["Valid Parentheses", "validate-parentheses", "E"], ["Min Stack", "minimum-stack", "M"], ["Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation", "M"], ["Daily Temperatures", "daily-temperatures", "M"], ["Car Fleet", "car-fleet", "M"], ["Largest Rectangle in Histogram", "largest-rectangle-in-histogram", "H"]],
  "Binary search": [["Binary Search", "binary-search", "E"], ["Search a 2D Matrix", "search-2d-matrix", "M"], ["Koko Eating Bananas", "eating-bananas", "M"], ["Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array", "M"], ["Search in Rotated Sorted Array", "find-target-in-rotated-sorted-array", "M"], ["Time Based Key Value Store", "time-based-key-value-store", "M"], ["Median of Two Sorted Arrays", "median-of-two-sorted-arrays", "H"]],
  "Linked list": [["Reverse Linked List", "reverse-a-linked-list", "E"], ["Merge Two Sorted Lists", "merge-two-sorted-linked-lists", "E"], ["Linked List Cycle", "linked-list-cycle-detection", "E"], ["Reorder List", "reorder-linked-list", "M"], ["Remove Nth Node From End of List", "remove-node-from-end-of-linked-list", "M"], ["Copy List With Random Pointer", "copy-linked-list-with-random-pointer", "M"], ["Add Two Numbers", "add-two-numbers", "M"], ["Find the Duplicate Number", "find-duplicate-integer", "M"], ["LRU Cache", "lru-cache", "M"], ["Merge K Sorted Lists", "merge-k-sorted-linked-lists", "H"], ["Reverse Nodes in K Group", "reverse-nodes-in-k-group", "H"]],
  "Trees": [["Invert Binary Tree", "invert-a-binary-tree", "E"], ["Maximum Depth of Binary Tree", "depth-of-binary-tree", "E"], ["Diameter of Binary Tree", "binary-tree-diameter", "E"], ["Balanced Binary Tree", "balanced-binary-tree", "E"], ["Same Tree", "same-binary-tree", "E"], ["Subtree of Another Tree", "subtree-of-a-binary-tree", "E"], ["Lowest Common Ancestor of a Binary Search Tree", "lowest-common-ancestor-in-binary-search-tree", "M"], ["Binary Tree Level Order Traversal", "level-order-traversal-of-binary-tree", "M"], ["Binary Tree Right Side View", "binary-tree-right-side-view", "M"], ["Count Good Nodes in Binary Tree", "count-good-nodes-in-binary-tree", "M"], ["Validate Binary Search Tree", "valid-binary-search-tree", "M"], ["Kth Smallest Element in a BST", "kth-smallest-integer-in-bst", "M"], ["Construct Binary Tree from Preorder and Inorder Traversal", "binary-tree-from-preorder-and-inorder-traversal", "M"], ["Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum", "H"], ["Serialize and Deserialize Binary Tree", "serialize-and-deserialize-binary-tree", "H"]],
  "Tries": [["Implement Trie Prefix Tree", "implement-prefix-tree", "M"], ["Design Add and Search Words Data Structure", "design-word-search-data-structure", "M"], ["Word Search II", "search-for-word-ii", "H"]],
  "Heap and priority queue": [["Kth Largest Element in a Stream", "kth-largest-integer-in-a-stream", "E"], ["Last Stone Weight", "last-stone-weight", "E"], ["K Closest Points to Origin", "k-closest-points-to-origin", "M"], ["Kth Largest Element in an Array", "kth-largest-element-in-an-array", "M"], ["Task Scheduler", "task-scheduling", "M"], ["Design Twitter", "design-twitter-feed", "M"], ["Find Median From Data Stream", "find-median-in-a-data-stream", "H"]],
  "Backtracking": [["Subsets", "subsets", "M"], ["Combination Sum", "combination-target-sum", "M"], ["Combination Sum II", "combination-target-sum-ii", "M"], ["Permutations", "permutations", "M"], ["Subsets II", "subsets-ii", "M"], ["Generate Parentheses", "generate-parentheses", "M"], ["Word Search", "search-for-word", "M"], ["Palindrome Partitioning", "palindrome-partitioning", "M"], ["Letter Combinations of a Phone Number", "combinations-of-a-phone-number", "M"], ["N Queens", "n-queens", "H"]],
  "Graphs": [["Number of Islands", "count-number-of-islands", "M"], ["Max Area of Island", "max-area-of-island", "M"], ["Clone Graph", "clone-graph", "M"], ["Walls and Gates", "islands-and-treasure", "M"], ["Rotting Oranges", "rotting-fruit", "M"], ["Pacific Atlantic Water Flow", "pacific-atlantic-water-flow", "M"], ["Surrounded Regions", "surrounded-regions", "M"], ["Course Schedule", "course-schedule", "M"], ["Course Schedule II", "course-schedule-ii", "M"], ["Graph Valid Tree", "valid-tree", "M"], ["Number of Connected Components in an Undirected Graph", "count-connected-components", "M"], ["Redundant Connection", "redundant-connection", "M"], ["Word Ladder", "word-ladder", "H"]],
  "Advanced graphs": [["Network Delay Time", "network-delay-time", "M"], ["Reconstruct Itinerary", "reconstruct-flight-path", "H"], ["Min Cost to Connect All Points", "min-cost-to-connect-points", "M"], ["Swim in Rising Water", "swim-in-rising-water", "H"], ["Alien Dictionary", "foreign-dictionary", "H"], ["Cheapest Flights Within K Stops", "cheapest-flight-path", "M"]],
  "1-D dynamic programming": [["Climbing Stairs", "climbing-stairs", "E"], ["Min Cost Climbing Stairs", "min-cost-climbing-stairs", "E"], ["House Robber", "house-robber", "M"], ["House Robber II", "house-robber-ii", "M"], ["Longest Palindromic Substring", "longest-palindromic-substring", "M"], ["Palindromic Substrings", "palindromic-substrings", "M"], ["Decode Ways", "decode-ways", "M"], ["Coin Change", "coin-change", "M"], ["Maximum Product Subarray", "maximum-product-subarray", "M"], ["Word Break", "word-break", "M"], ["Longest Increasing Subsequence", "longest-increasing-subsequence", "M"], ["Partition Equal Subset Sum", "partition-equal-subset-sum", "M"]],
  "2-D dynamic programming": [["Unique Paths", "count-paths", "M"], ["Longest Common Subsequence", "longest-common-subsequence", "M"], ["Best Time to Buy and Sell Stock with Cooldown", "buy-and-sell-crypto-with-cooldown", "M"], ["Coin Change II", "coin-change-ii", "M"], ["Target Sum", "target-sum", "M"], ["Interleaving String", "interleaving-string", "M"], ["Longest Increasing Path in a Matrix", "longest-increasing-path-in-matrix", "H"], ["Distinct Subsequences", "count-subsequences", "H"], ["Edit Distance", "edit-distance", "M"], ["Burst Balloons", "burst-balloons", "H"], ["Regular Expression Matching", "regular-expression-matching", "H"]],
  "Greedy": [["Maximum Subarray", "maximum-subarray", "M"], ["Jump Game", "jump-game", "M"], ["Jump Game II", "jump-game-ii", "M"], ["Gas Station", "gas-station", "M"], ["Hand of Straights", "hand-of-straights", "M"], ["Merge Triplets to Form Target Triplet", "merge-triplets-to-form-target", "M"], ["Partition Labels", "partition-labels", "M"], ["Valid Parenthesis String", "valid-parenthesis-string", "M"]],
  "Intervals": [["Insert Interval", "insert-new-interval", "M"], ["Merge Intervals", "merge-intervals", "M"], ["Non Overlapping Intervals", "non-overlapping-intervals", "M"], ["Meeting Rooms", "meeting-schedule", "E"], ["Meeting Rooms II", "meeting-schedule-ii", "M"], ["Minimum Interval to Include Each Query", "minimum-interval-including-query", "H"]],
  "Bit manipulation": [["Single Number", "single-number", "E"], ["Number of 1 Bits", "number-of-one-bits", "E"], ["Counting Bits", "counting-bits", "E"], ["Reverse Bits", "reverse-bits", "E"], ["Missing Number", "missing-number", "E"], ["Sum of Two Integers", "sum-of-two-integers", "M"], ["Reverse Integer", "reverse-integer", "M"]],
  "Math and geometry": [["Rotate Image", "rotate-matrix", "M"], ["Spiral Matrix", "spiral-matrix", "M"], ["Set Matrix Zeroes", "set-zeroes-in-matrix", "M"], ["Happy Number", "non-cyclical-number", "E"], ["Plus One", "plus-one", "E"], ["Pow(x, n)", "pow-x-n", "M"], ["Multiply Strings", "multiply-strings", "M"], ["Detect Squares", "count-squares", "M"]],
};
const NC = (slug) => "https://neetcode.io/problems/" + slug + "/question?list=neetcode150";
const HI = (path) => "https://www.hellointerview.com" + path;

/* The 14-session Hello Interview plan (from the system design prep task).
   tier is "Free" or "Premium" and shows as a badge on the slot. */
export const HI_PLAN = [
  { title: "System Design in a Hurry: introduction and the delivery framework", m: 90, tier: "Free", detail: "Read both pages and learn the order you walk an interviewer through.", links: [["Introduction", HI("/learn/system-design/in-a-hurry/introduction")], ["Delivery framework", HI("/learn/system-design/in-a-hurry/delivery")]] },
  { title: "System Design in a Hurry: core concepts", m: 90, tier: "Free", detail: "A long page. Take your time and reread what's new to you.", links: [["Core concepts", HI("/learn/system-design/in-a-hurry/core-concepts")]] },
  { title: "System Design in a Hurry: key technologies", tier: "Free", detail: "The longest page in the course. Go slowly on anything you haven't used, and finish it the next day if it runs over.", m: 120, links: [["Key technologies", HI("/learn/system-design/in-a-hurry/key-technologies")]] },
  { title: "Guided Practice: Bitly", m: 90, tier: "Free", detail: "The one Guided Practice problem you can do without Premium. Read the write-up after.", links: [["Guided Practice: Bitly", HI("/practice/system-design/bitly")], ["Bitly write-up", HI("/learn/system-design/problem-breakdowns/bitly")]] },
  { title: "Guided Practice: Dropbox", m: 90, tier: "Premium", detail: "Press Start on Dropbox in the Guided Practice list. The write-up is free if you want it after.", links: [["Guided Practice list", HI("/practice/system-design")], ["Dropbox write-up", HI("/learn/system-design/problem-breakdowns/dropbox")]] },
  { title: "Mock with Claude: live map of drone telemetry", m: 60, tier: "Free", detail: "Ask Claude for a 45-minute mock: thousands of drones send position updates every second, operators watch a live map. Then rewrite your weakest step." },
  { title: "Guided Practice: Ticketmaster", m: 90, tier: "Premium", detail: "Press Start on Ticketmaster in the Guided Practice list.", links: [["Guided Practice list", HI("/practice/system-design")], ["Ticketmaster write-up", HI("/learn/system-design/problem-breakdowns/ticketmaster")]] },
  { title: "Guided Practice: FB News Feed", m: 90, tier: "Premium", detail: "Press Start on FB News Feed in the Guided Practice list.", links: [["Guided Practice list", HI("/practice/system-design")], ["News Feed write-up", HI("/learn/system-design/problem-breakdowns/fb-news-feed")]] },
  { title: "Mock with Claude: sending commands over a flaky network", m: 60, tier: "Free", detail: "Ask Claude for a 45-minute mock: send tasks to field devices that drop off the network, and make sure each task runs exactly once. Then rewrite your weakest step." },
  { title: "Guided Practice: WhatsApp", m: 90, tier: "Premium", detail: "Press Start on WhatsApp in the Guided Practice list.", links: [["Guided Practice list", HI("/practice/system-design")], ["WhatsApp write-up", HI("/learn/system-design/problem-breakdowns/whatsapp")]] },
  { title: "Guided Practice: Uber", m: 90, tier: "Premium", detail: "Press Start on Uber in the Guided Practice list. It's a Hard one.", links: [["Guided Practice list", HI("/practice/system-design")], ["Uber write-up", HI("/learn/system-design/problem-breakdowns/uber")]] },
  { title: "Mock with Claude: sensor data pipeline for many sites", m: 60, tier: "Free", detail: "Ask Claude for a 45-minute mock: collect sensor readings from hundreds of sites, store them, and alert within seconds. Then rewrite your weakest step." },
  { title: "Hello Interview AI mock interview, 1 of 2", m: 60, tier: "Premium", detail: "A full mock with Hello Interview's AI interviewer. The Live Practice page shows how many your plan includes.", links: [["Live Practice", HI("/live")]] },
  { title: "Hello Interview AI mock interview, 2 of 2", m: 60, tier: "Premium", detail: "Pick a problem you haven't seen. Compare the feedback with your first mock.", links: [["Live Practice", HI("/live")]] },
  { title: "Peer mock interview", m: 60, tier: "Free", detail: "One mock with a person, a friend or a peer mock site, on a problem from the Guided Practice list you haven't done." },
];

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
  const ncUsed = {}, ncSeen = new Set();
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
      const pat = PATTERNS[day.g % PATTERNS.length], list = NEETCODE[pat], k = ncUsed[pat] = (ncUsed[pat] ?? -1) + 1;
      const [pname, pslug, pdiff] = list[k % list.length];
      ncSeen.add(pslug);
      day.code = { id: id + ".code", kind: "code", m: DUR.code, pat, prob: pname, diff: pdiff, again: k >= list.length, links: [["Open on NeetCode", NC(pslug)]] };
      if (ph.drill) day.drill = { id: id + ".drill", kind: "drill", m: DUR.drill, title: DRILLS[dc++ % DRILLS.length], detail: "From scratch in PyTorch or NumPy. No references for the first 20 minutes." };
      let sd;
      if (ph.sd === "hi" && hi < HI_PLAN.length) { const h = HI_PLAN[hi++]; sd = { ...h, part: `Hello Interview ${hi} of ${HI_PLAN.length}` }; }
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
  const DN = { E: "Easy", M: "Medium", H: "Hard" };
  const unused = Object.entries(NEETCODE).flatMap(([pat, l]) => l.filter(([, s]) => !ncSeen.has(s)).map((x) => [pat, ...x]));
  const spare = [...unused.filter((x) => x[3] === "E"), ...unused.filter((x) => x[3] === "M")];
  let si = 0;
  Object.keys(PINS).sort().forEach((ds) => (PINS[ds].items || []).forEach((x) => {
    if (x.kind !== "code" || x.links || si >= spare.length) return;
    const [pat, name, slug, diff] = spare[si++];
    x.title = "Optional NeetCode: " + name;
    x.detail = `${pat}, ${DN[diff]}. Skip it if the day is full.`;
    x.links = [["Open on NeetCode", NC(slug)]];
  }));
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
    if (pin && pin.replace) sched[ds] = { pin };
    else if (st === "off") sched[ds] = { off: true, reason: days[ds]?.state === "off" ? "" : DAYS_OFF[ds] };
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
    const D = { E: "Easy", M: "Medium", H: "Hard" }[p.code.diff] || "";
    L.push({ ...p.code, title: (fri ? "Rust" : "Python") + ": " + p.code.prob, detail: `NeetCode 150 · ${p.code.pat} · ${D}.` + (p.code.again ? " A second pass, to see if it sticks." : "") + (fri ? " Your one Rust day a week." : "") });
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
export const linkOf = (k) => (Array.isArray(k) ? k : LINKS[k]);
