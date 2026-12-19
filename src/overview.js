/* =====================================================================
   OVERVIEW — the plain-language summary shown on the Overview page.
   It states what the course is right now. Keep it in step with plan.js:
   when the plan changes, rewrite the parts that changed. No history.
   ===================================================================== */

export const INTRO =
  "A full-time, self-paced course in how large language models are built, trained and served. " +
  "It starts with PyTorch, works through Stanford's CS336 (Language Modeling from Scratch) using its free " +
  "lectures and public assignments, and ends with three portfolio projects aimed at inference and RL " +
  "infrastructure roles.";

/* One plain-language line per phase, keyed by phase id in plan.js.
   A phase missing here falls back to its goal from plan.js. */
export const PHASE_PLAIN = {
  warm: "Finish the linear algebra behind LLMs on LearnHarness, then learn PyTorch, the Python library most models are written in, and end by coding along to Karpathy's \"Let's build GPT\".",
  a1: "Build and train a small language model from nothing: tokenizer, transformer, optimizer and training loop.",
  a2: "Make training fast: profile it, write a GPU attention kernel in Triton (FlashAttention-2), and split training across several GPUs.",
  a3: "Scaling laws: use small training runs to predict the best model size for a given compute budget.",
  a4: "Turn raw web pages into clean training data by filtering for language and quality and removing duplicates.",
  a5: "Post-training: teach a model to reason through math with fine-tuning and reinforcement learning (GRPO).",
  buf: "Catch-up time, then reading how vLLM, the most widely used open-source inference server, works inside.",
  pa: "Project: your own LLM inference server in Python, with continuous batching (new requests join a running batch) and a KV cache, benchmarked against vLLM.",
  pb: "Project: use reinforcement learning to train a small model to write Rust, with passing cargo test as the reward.",
  pr: "Project: rewrite the server's scheduler and HTTP layer in Rust, then land a pull request in an open-source inference project.",
};

export const SECTIONS = [
  {
    h: "How each day works",
    p: [
      "Two 2.5-hour deep-work blocks on the current phase, plus practice slots: a NeetCode 150 problem (Python, Rust on Fridays), an ML drill (writing a piece like attention from memory) and system design. System design starts with 15 Hello Interview sessions, timed for careful reading: 1.5 hours for each lesson or Guided Practice problem, 1 hour for each mock. The first four are free, and Premium is needed from session 5. Each slot links its exact problem or lesson. Sundays are rest days.",
    ],
  },
  {
    h: "What you'll be able to do",
    list: [
      "Build every part of a transformer language model yourself, from tokenizer to training loop.",
      "Find where GPU time and memory go in training and inference, and fix it, including with a Triton kernel.",
      "Train across several GPUs, plan runs with scaling laws and build training data from the raw web.",
      "Fine-tune models and train them with reinforcement learning, including the environment and reward.",
      "Build and benchmark an LLM inference server in Python and Rust.",
    ],
  },
  {
    h: "Jobs this prepares you for",
    p: [
      "Mainly ML inference and model serving engineering, the teams that make models fast and cheap in production, where your Rust background is an edge. Second, RL and post-training infrastructure: the environments, rewards and pipelines labs use to train models after pre-training. It also covers enough for general ML infrastructure roles. Deep CUDA work isn't in this plan, so GPU kernel specialist roles would need more.",
    ],
  },
  {
    h: "What you'll have to show",
    list: [
      "Published CS336 assignments with short write-ups.",
      "An inference server in Python and Rust, with benchmarks against vLLM.",
      "An RL environment and trained model on Hugging Face.",
      "A pull request to an open-source inference project.",
    ],
  },
];
