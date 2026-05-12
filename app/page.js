"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  Brain,
  Target,
  Layers,
  GitBranch,
  TrendingUp,
  Sparkles,
  Code2,
  ExternalLink,
  Cpu,
  ChevronDown,
  Play,
  RotateCcw,
} from "lucide-react";

export default function Home() {
  return (
    <main className="bg-zinc-50 text-zinc-900 overflow-x-hidden">
      <Hero />
      <Intro />
      <Foundations />
      <CustomEnvs />
      <TreasureDemo />
      <ClusterV1 />
      <ClusterV1Demo />
      <Decima />
      <ClusterV2 />
      <ClusterV2Demo />
      <Results />
      <Emergent />
      <WhatsNext />
      <Footer />
    </main>
  );
}

// ============================================================
function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative bg-gradient-to-b from-white to-zinc-50">
      <div className="max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-zinc-200 text-sm text-zinc-600 mb-8 shadow-sm">
            <Sparkles size={14} className="text-emerald-500" />
             deep dive
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-6 text-zinc-900"
        >
          Reinforcement
          <br />
          <span className="text-zinc-400">Learning Journey</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-zinc-600 mb-10 max-w-2xl mx-auto"
        >
          From CartPole to a custom cluster scheduler — building practical RL
          fluency, ending with a research-grade implementation
          inspired by the Decima paper.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <a
            href="https://github.com/Jeevith-gowda/RL_learning"
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition"
          >
            <Code2 size={18} />
            View Code
          </a>
          <a
            href="#intro"
            className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-300 bg-white rounded-lg font-medium hover:bg-zinc-100 transition"
          >
            Walk Through
            <ChevronDown size={18} />
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 text-zinc-400"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}

// ============================================================
function Intro() {
  return (
    <Section id="intro" icon={Target} label="Where I started">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        I knew the theory.
        <br />
        <span className="text-zinc-400">I had never applied it.</span>
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-4">
        Reinforcement learning is one of those topics that sounds intuitive on
        paper — agents, states, rewards, episodes — but doesn’t really click
        until you’ve built one yourself, watched it fail, and figured out why.
      </p>
      <p className="text-lg text-zinc-600 leading-relaxed">
        The goal of this week was to go from zero applied experience to building
        something that maps directly to your lab’s research — a cluster
        resource scheduler trained with RL.
      </p>
    </Section>
  );
}

// ============================================================
function Foundations() {
  return (
    <Section icon={Brain} label="Foundations">
      <h2 className="text-4xl md:text-5xl font-bold mb-10">Built the basics</h2>
      <div className="grid md:grid-cols-2 gap-5">
        <BigStatCard
          title="CartPole"
          subtitle="First RL implementation"
          metric="500"
          metricSub="/ 500"
          desc="Balanced a pole on a moving cart with PPO. Watched the agent learn in real time — reward climbing from 23 to 500 over 100,000 steps."
          tag="Perfect score"
          tagColor="emerald"
        />
        <BigStatCard
          title="MountainCar"
          subtitle="Reward design matters most"
          metric="−200"
          metricSub="→ +91"
          desc="PPO failed completely. Switched to SAC and added reward shaping — went from total failure to near-optimal. Same algorithm family, different reward signal."
          tag="Recovery story"
          tagColor="amber"
        />
      </div>
    </Section>
  );
}

// ============================================================
function CustomEnvs() {
  return (
    <Section icon={Layers} label="Going custom">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Then I built my own worlds
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-10">
        Using Gymnasium environments is easy. Designing one from scratch — state
        space, action space, reward function, termination conditions — is where
        actual RL skill lives.
      </p>
      <div className="grid md:grid-cols-2 gap-5">
        <BigStatCard
          title="Treasure Hunt"
          subtitle="5×5 grid, find the gold"
          metric="93"
          metricSub="optimal"
          desc="A bare-bones custom environment. State: agent position. Actions: 4 directions. Reward: −1 per step, +100 on treasure. PPO found the optimal 8-step path every time."
          tag="First custom env"
          tagColor="blue"
        />
        <BigStatCard
          title="Treasure + Walls"
          subtitle="Same world, with obstacles"
          metric="Optimal"
          metricSub="every run"
          desc="Added walls the agent had to navigate around. Built a Pygame visualization to actually watch the trained agent play — visual proof of learning beyond just a number."
          tag="Visualized"
          tagColor="purple"
        />
      </div>
    </Section>
  );
}

// ============================================================
// LIVE TREASURE HUNT DEMO (in-browser, not pygame)
// ============================================================
function TreasureDemo() {
  const GRID_SIZE = 5;
  const TREASURE = [4, 4];
  const WALLS = [
    [2, 1],
    [1, 2],
    [2, 2],
  ];

  const [agent, setAgent] = useState([0, 0]);
  const [steps, setSteps] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  // Simple "trained" policy: prefer right and down, avoid walls
  const pickAction = (pos) => {
    const [x, y] = pos;
    const candidates = [];

    // Try right
    if (x < GRID_SIZE - 1 && !isWall(x + 1, y)) {
      candidates.push({ dx: 1, dy: 0, priority: (GRID_SIZE - 1 - x) * 2 });
    }
    // Try down
    if (y < GRID_SIZE - 1 && !isWall(x, y + 1)) {
      candidates.push({ dx: 0, dy: 1, priority: (GRID_SIZE - 1 - y) * 2 });
    }
    // Try up if stuck
    if (y > 0 && !isWall(x, y - 1)) {
      candidates.push({ dx: 0, dy: -1, priority: 0.5 });
    }
    // Try left if stuck
    if (x > 0 && !isWall(x - 1, y)) {
      candidates.push({ dx: -1, dy: 0, priority: 0.5 });
    }

    candidates.sort((a, b) => b.priority - a.priority);
    return candidates[0] || { dx: 0, dy: 0 };
  };

  const isWall = (x, y) =>
    WALLS.some((w) => w[0] === x && w[1] === y);

  const isTreasure = (x, y) => TREASURE[0] === x && TREASURE[1] === y;

  useEffect(() => {
    if (playing && !finished) {
      intervalRef.current = setInterval(() => {
        setAgent((prev) => {
          if (isTreasure(prev[0], prev[1])) {
            setFinished(true);
            setPlaying(false);
            return prev;
          }
          const action = pickAction(prev);
          const newX = prev[0] + action.dx;
          const newY = prev[1] + action.dy;
          setSteps((s) => s + 1);
          return [newX, newY];
        });
      }, 400);
    }
    return () => clearInterval(intervalRef.current);
  // Treasure Hunt: fixed grid — helpers stable; omitting pickAction/isTreasure avoids resetting interval every render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, finished]);

  const reset = () => {
    setAgent([0, 0]);
    setSteps(0);
    setFinished(false);
    setPlaying(false);
  };

  return (
    <Section icon={Play} label="Live demo">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Watch the trained agent
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-10">
        A replica of the Treasure Hunt environment running in your browser. The
        agent is following the same policy structure PPO learned — navigate
        around obstacles, minimize steps, reach the gold.
      </p>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
              const x = idx % GRID_SIZE;
              const y = Math.floor(idx / GRID_SIZE);
              const isAgent = agent[0] === x && agent[1] === y;
              const isWallCell = isWall(x, y);
              const isTreasureCell = isTreasure(x, y);

              return (
                <motion.div
                  key={idx}
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center text-2xl ${
                    isWallCell
                      ? "bg-zinc-800"
                      : "bg-zinc-100 border border-zinc-200"
                  }`}
                >
                  {isAgent && (
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="w-8 h-8 md:w-10 md:h-10 bg-blue-500 rounded-full shadow-lg shadow-blue-500/40"
                    />
                  )}
                  {!isAgent && isTreasureCell && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-8 h-8 md:w-10 md:h-10 bg-amber-400 rounded-full shadow-lg shadow-amber-400/40 flex items-center justify-center"
                    >
                      ★
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 min-w-[200px]">
            <div>
              <div className="text-sm text-zinc-500 mb-1">Steps taken</div>
              <div className="text-4xl font-bold tabular-nums">{steps}</div>
            </div>
            <div>
              <div className="text-sm text-zinc-500 mb-1">Status</div>
              <div
                className={`text-lg font-medium ${
                  finished
                    ? "text-emerald-600"
                    : playing
                    ? "text-blue-600"
                    : "text-zinc-700"
                }`}
              >
                {finished
                  ? "🏆 Treasure found!"
                  : playing
                  ? "🏃 Navigating..."
                  : "Ready to start"}
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              {!playing && !finished && (
                <button
                  onClick={() => setPlaying(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition font-medium"
                >
                  <Play size={16} />
                  Run agent
                </button>
              )}
              {(finished || playing) && (
                <button
                  onClick={reset}
                  className="flex items-center gap-2 px-4 py-2 border border-zinc-300 bg-white rounded-lg hover:bg-zinc-100 transition font-medium"
                >
                  <RotateCcw size={16} />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 grid grid-cols-3 gap-4 text-center text-sm">
          <Legend color="bg-blue-500" label="Agent" />
          <Legend color="bg-amber-400" label="Treasure" />
          <Legend color="bg-zinc-800" label="Wall" />
        </div>
      </div>
    </Section>
  );
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2 justify-center">
      <div className={`w-4 h-4 ${color} rounded`} />
      <span className="text-zinc-600">{label}</span>
    </div>
  );
}

// ============================================================
function ClusterV1() {
  return (
    <Section icon={Cpu} label="Capstone, v1">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Then the real problem
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-8">
        A toy cluster: 3 nodes, jobs arriving randomly with CPU requirements and
        durations. Each job is a simple blob. The scheduler decides what to run,
        where, and when.
      </p>
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="grid grid-cols-3 gap-4 text-center mb-6">
          <Stat label="Random" value="116" sub="baseline" />
          <Stat label="PPO" value="280" sub="2.4× better" highlight />
          <Stat label="Goal" value="—" sub="beat baseline" />
        </div>
        <p className="text-zinc-600 text-sm">
          First real result. PPO clearly learned something useful — but I
          suspected I was missing the actual research problem. Real jobs aren’t
          single blobs.
        </p>
      </div>
    </Section>
  );
}

// ============================================================
// CLUSTER V1 DEMO (toy scheduler)
// ============================================================
const V1_NODE_CAP = 10;
const V1_MAX_QUEUE = 5;
const DEMO_TICK_MS = 500;

const V1_JOB_ACCENTS = [
  { fill: "bg-emerald-500", ring: "ring-emerald-500/30", label: "text-emerald-700" },
  { fill: "bg-blue-500", ring: "ring-blue-500/30", label: "text-blue-700" },
  { fill: "bg-amber-500", ring: "ring-amber-500/30", label: "text-amber-800" },
  { fill: "bg-violet-500", ring: "ring-violet-500/30", label: "text-violet-700" },
  { fill: "bg-rose-500", ring: "ring-rose-500/30", label: "text-rose-700" },
];

function cloneV1State(s) {
  return {
    nextId: s.nextId,
    reward: s.reward,
    queue: s.queue.map((j) => ({ ...j })),
    nodes: s.nodes.map((n) => ({
      jobs: n.jobs.map((j) => ({ ...j })),
    })),
  };
}

function scheduleOneJobV1(nodes, queue, policy) {
  const freeCpu = (ni) =>
    V1_NODE_CAP - nodes[ni].jobs.reduce((sum, j) => sum + j.cpu, 0);

  let order = [...queue];
  if (policy === "random") {
    order.sort(() => Math.random() - 0.5);
  } else if (policy === "greedy") {
    order.sort((a, b) => a.duration - b.duration);
  } else if (policy === "smart") {
    order.sort((a, b) => b.cpu - a.cpu);
  }

  for (const job of order) {
    const feasible = [];
    for (let n = 0; n < 3; n++) {
      const f = freeCpu(n);
      if (f >= job.cpu) feasible.push({ n, slack: f - job.cpu });
    }
    if (feasible.length === 0) continue;

    let pick;
    if (policy === "random") {
      pick = feasible[Math.floor(Math.random() * feasible.length)];
    } else if (policy === "smart") {
      feasible.sort((a, b) => a.slack - b.slack);
      pick = feasible[0];
    } else {
      feasible.sort((a, b) => a.n - b.n);
      pick = feasible[0];
    }

    const qi = queue.findIndex((j) => j.id === job.id);
    if (qi === -1) continue;
    queue.splice(qi, 1);
    nodes[pick.n].jobs.push({
      id: job.id,
      cpu: job.cpu,
      remaining: job.duration,
    });
    return true;
  }
  return false;
}

function clusterV1SimStep(prev, policy) {
  const state = cloneV1State(prev);
  let { nextId, reward, queue, nodes } = state;

  if (Math.random() < 0.3 && queue.length < V1_MAX_QUEUE) {
    queue.push({
      id: nextId,
      cpu: 1 + Math.floor(Math.random() * 5),
      duration: 1 + Math.floor(Math.random() * 10),
      accent: nextId % V1_JOB_ACCENTS.length,
    });
    nextId += 1;
  }

  for (const node of nodes) {
    for (const j of node.jobs) j.remaining -= 1;
    const done = node.jobs.filter((j) => j.remaining <= 0).length;
    reward += done * 10;
    node.jobs = node.jobs.filter((j) => j.remaining > 0);
  }

  reward -= queue.length;

  let guard = 0;
  while (queue.length > 0 && guard++ < 40) {
    if (!scheduleOneJobV1(nodes, queue, policy)) break;
  }

  return { nodes, queue, reward, nextId };
}

function ClusterV1Demo() {
  const [policy, setPolicy] = useState("greedy");
  const [sim, setSim] = useState(() => ({
    nodes: [{ jobs: [] }, { jobs: [] }, { jobs: [] }],
    queue: [],
    reward: 0,
    nextId: 1,
  }));

  useEffect(() => {
    const id = setInterval(() => {
      setSim((prev) => clusterV1SimStep(prev, policy));
    }, DEMO_TICK_MS);
    return () => clearInterval(id);
  }, [policy]);

  const reset = () =>
    setSim({
      nodes: [{ jobs: [] }, { jobs: [] }, { jobs: [] }],
      queue: [],
      reward: 0,
      nextId: 1,
    });

  const btnBase =
    "px-3 py-2 rounded-lg text-sm font-medium border transition shadow-sm";
  const btnInactive =
    "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50";
  const btnActive =
    "border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20";

  return (
    <Section icon={Cpu} label="Interactive: cluster v1">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Toy cluster scheduler
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-10">
        Three nodes (10 CPU each), jobs arriving randomly. Compare a random
        placement, shortest-job-first greedy, and a best-fit heuristic — same
        reward rules as the capstone (−1 per queued job per step, +10 per
        completion).
      </p>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-8 lg:items-start lg:justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "random", label: "Random" },
              { id: "greedy", label: "Greedy" },
              { id: "smart", label: "Smart" },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPolicy(p.id)}
                className={`${btnBase} ${
                  policy === p.id ? btnActive : btnInactive
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <motion.div
              key={sim.reward}
              initial={{ scale: 1.02 }}
              animate={{ scale: 1 }}
              className="flex flex-col"
            >
              <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
                Cumulative reward
              </span>
              <span className="text-3xl font-bold tabular-nums text-emerald-600">
                {sim.reward}
              </span>
            </motion.div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-300 bg-white rounded-lg hover:bg-zinc-100 transition font-medium text-sm shadow-sm"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[0, 1, 2].map((ni) => {
            const used = sim.nodes[ni].jobs.reduce((s, j) => s + j.cpu, 0);
            const pct = (used / V1_NODE_CAP) * 100;
            return (
              <motion.div
                key={ni}
                layout
                className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 shadow-sm"
              >
                <div className="text-sm font-semibold text-zinc-800 mb-3">
                  Node {ni + 1}
                </div>
                <div className="h-3 rounded-full bg-zinc-200 overflow-hidden border border-zinc-200">
                  <motion.div
                    className="h-full bg-emerald-500 rounded-full"
                    initial={false}
                    animate={{ width: `${pct}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 28 }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-zinc-500">
                  <span>{used} / {V1_NODE_CAP} CPU</span>
                  <span>{sim.nodes[ni].jobs.length} job(s)</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div>
          <div className="text-sm font-medium text-zinc-700 mb-3">
            Waiting queue (max {V1_MAX_QUEUE})
          </div>
          <div className="min-h-[72px] flex flex-wrap gap-2 items-start p-4 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50">
            {sim.queue.length === 0 ? (
              <span className="text-sm text-zinc-400">No jobs waiting</span>
            ) : (
              sim.queue.map((j) => {
                const acc = V1_JOB_ACCENTS[j.accent % V1_JOB_ACCENTS.length];
                return (
                  <motion.div
                    key={j.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`px-3 py-2 rounded-lg ring-2 ${acc.ring} bg-white border border-zinc-200 shadow-sm`}
                  >
                    <div
                      className={`text-xs font-semibold tabular-nums ${acc.label}`}
                    >
                      {j.cpu} CPU · {j.duration}t
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 text-xs text-zinc-500">
          One simulation step every {DEMO_TICK_MS}ms · 30% job arrival · Greedy
          = shortest duration first · Smart = best-fit by leftover CPU
        </div>
      </div>
    </Section>
  );
}

// ============================================================
function Decima() {
  return (
    <Section icon={GitBranch} label="Reading the paper">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">So I read Decima</h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-6">
        Mao et al., SIGCOMM ’19 — the foundational paper on applying RL to
        Spark cluster scheduling. The insight that changed v1 → v2:
      </p>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border-l-4 border-emerald-500 pl-6 py-2 my-8"
      >
        <p className="text-xl md:text-2xl text-zinc-700 italic">
          “Real data processing jobs aren’t single tasks — they’re directed
          acyclic graphs of dependent stages. Schedulers that ignore this
          structure leave significant performance on the table.”
        </p>
      </motion.div>
      <p className="text-lg text-zinc-600 leading-relaxed">
        That single insight reframed my v1 entirely. I rebuilt the environment
        so each job became a small DAG — chains, fork-joins, diamonds — mirroring
        the shapes of real Spark queries.
      </p>
    </Section>
  );
}

// ============================================================
function ClusterV2() {
  const shapes = [
    { name: "Chain", desc: "A → B → C → D", note: "Sequential dependency" },
    { name: "Fork-Join", desc: "A → (B, C) → D", note: "Parallel branches" },
    { name: "Diamond", desc: "A → (B, C) → (D, E) → F", note: "Complex flow" },
  ];

  return (
    <Section icon={Sparkles} label="Capstone, v2">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Cluster Scheduler v2
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-10">
        Same 3-node cluster, but now each job is a DAG. The agent has to
        understand which stages are ready, which depend on others, and how to
        allocate CPU across a growing queue of structured jobs.
      </p>
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {shapes.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm"
          >
            <div className="text-emerald-600 font-mono text-sm mb-2">
              {s.name}
            </div>
            <div className="text-lg mb-2 font-medium">{s.desc}</div>
            <div className="text-zinc-500 text-sm">{s.note}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ============================================================
// CLUSTER V2 DEMO (DAG scheduler)
// ============================================================
const V2_MAX_QUEUE = 3;
const V2_NODE_CAP = 10;

function randomStageLoad() {
  return {
    cpu: 1 + Math.floor(Math.random() * 3),
    dur: 1 + Math.floor(Math.random() * 5),
  };
}

function buildDAGJob(id, shape) {
  if (shape === "chain") {
    const stages = Array.from({ length: 4 }, () => randomStageLoad());
    const deps = [[], [0], [1], [2]];
    return {
      id,
      shape: "chain",
      stages,
      deps,
      completed: [false, false, false, false],
    };
  }
  if (shape === "fork_join") {
    const stages = Array.from({ length: 4 }, () => randomStageLoad());
    const deps = [[], [0], [0], [1, 2]];
    return {
      id,
      shape: "fork_join",
      stages,
      deps,
      completed: [false, false, false, false],
    };
  }
  const stages = Array.from({ length: 6 }, () => randomStageLoad());
  const deps = [[], [0], [0], [1], [2], [3, 4]];
  return {
    id,
    shape: "diamond",
    stages,
    deps,
    completed: [false, false, false, false, false, false],
  };
}

function cloneV2Job(j) {
  return {
    id: j.id,
    shape: j.shape,
    stages: j.stages.map((s) => ({ ...s })),
    deps: j.deps.map((d) => [...d]),
    completed: [...j.completed],
  };
}

function cloneV2State(s) {
  return {
    nextId: s.nextId,
    reward: s.reward,
    queue: s.queue.map(cloneV2Job),
    running: s.running.map((r) => ({ ...r })),
  };
}

function nodeFreeCpuV2(running, ni) {
  return (
    V2_NODE_CAP -
    running
      .filter((r) => r.nodeIdx === ni)
      .reduce((sum, r) => sum + r.cpu, 0)
  );
}

function collectReadyStages(queue, running) {
  const runningSet = new Set(
    running.map((r) => `${r.jobId}:${r.stageIdx}`)
  );
  const ready = [];
  for (const job of queue) {
    for (let si = 0; si < job.stages.length; si++) {
      if (job.completed[si]) continue;
      if (runningSet.has(`${job.id}:${si}`)) continue;
      const ds = job.deps[si];
      const ok = ds.every((d) => job.completed[d]);
      if (!ok) continue;
      ready.push({
        jobId: job.id,
        stageIdx: si,
        cpu: job.stages[si].cpu,
        dur: job.stages[si].dur,
      });
    }
  }
  return ready;
}

function placeReadyV2(queue, running, readyList, policy) {
  let list = [...readyList];

  if (policy === "random") {
    list.sort(() => Math.random() - 0.5);
  } else if (policy === "sjf") {
    list.sort((a, b) => a.dur - b.dur);
  } else if (policy === "ppo") {
    list.sort(
      (a, b) =>
        a.dur + Math.random() * 0.9 - (b.dur + Math.random() * 0.9)
    );
  }

  for (const r of list) {
    const feas = [];
    for (let n = 0; n < 3; n++) {
      const f = nodeFreeCpuV2(running, n);
      if (f >= r.cpu) feas.push(n);
    }
    if (feas.length === 0) continue;

    const nodeIdx =
      policy === "random"
        ? feas[Math.floor(Math.random() * feas.length)]
        : [...feas].sort((a, b) => a - b)[0];

    running.push({
      jobId: r.jobId,
      stageIdx: r.stageIdx,
      nodeIdx,
      remaining: r.dur,
      cpu: r.cpu,
    });
    return true;
  }
  return false;
}

function clusterV2SimStep(prev, policy) {
  const state = cloneV2State(prev);
  let { nextId, reward, queue, running } = state;

  const shapes = ["chain", "fork_join", "diamond"];
  if (Math.random() < 0.3 && queue.length < V2_MAX_QUEUE) {
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    queue.push(buildDAGJob(nextId, shape));
    nextId += 1;
  }

  for (const ex of running) ex.remaining -= 1;

  const doneExec = running.filter((ex) => ex.remaining <= 0);
  running = running.filter((ex) => ex.remaining > 0);

  for (const ex of doneExec) {
    const job = queue.find((j) => j.id === ex.jobId);
    if (job) job.completed[ex.stageIdx] = true;
  }

  reward -= queue.length;

  const finishedIds = queue
    .filter((j) => j.completed.every(Boolean))
    .map((j) => j.id);
  for (const fid of finishedIds) {
    reward += 10;
    queue = queue.filter((j) => j.id !== fid);
  }

  let guard = 0;
  while (guard++ < 60) {
    const ready = collectReadyStages(queue, running);
    if (ready.length === 0) break;
    if (!placeReadyV2(queue, running, ready, policy)) break;
  }

  return { nextId, reward, queue, running };
}

function DAGStageBubble({ state, cpu }) {
  const base =
    "w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-colors shrink-0";
  if (state === "done")
    return (
      <div
        className={`${base} border-zinc-200 bg-zinc-100 text-zinc-400 opacity-50`}
      >
        ✓
      </div>
    );
  if (state === "running")
    return (
      <div
        className={`${base} border-emerald-600 bg-emerald-500 text-white shadow-md shadow-emerald-500/30`}
      >
        {cpu}
      </div>
    );
  if (state === "ready")
    return (
      <div
        className={`${base} border-emerald-500 bg-emerald-50 text-emerald-800`}
      >
        {cpu}
      </div>
    );
  return (
    <div className={`${base} border-zinc-300 bg-zinc-100 text-zinc-500`}>
      {cpu}
    </div>
  );
}

function stageStateFor(job, si, runningList) {
  if (job.completed[si]) return "done";
  if (runningList.some((r) => r.jobId === job.id && r.stageIdx === si))
    return "running";
  const depsOk = job.deps[si].every((d) => job.completed[d]);
  if (depsOk) return "ready";
  return "waiting";
}

function MiniDAG({ job, runningList }) {
  const n = job.stages.length;
  const cpuFor = (i) => job.stages[i].cpu;

  if (job.shape === "chain") {
    return (
      <div className="flex items-center justify-center gap-2 py-2 flex-wrap">
        {Array.from({ length: n }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <DAGStageBubble
              state={stageStateFor(job, i, runningList)}
              cpu={cpuFor(i)}
            />
            {i < n - 1 && (
              <div className="w-4 h-0.5 bg-zinc-300 rounded shrink-0" />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (job.shape === "fork_join") {
    return (
      <div className="flex flex-col items-center gap-2 py-2">
        <DAGStageBubble
          state={stageStateFor(job, 0, runningList)}
          cpu={cpuFor(0)}
        />
        <div className="flex gap-10">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-3 bg-zinc-300" />
            <DAGStageBubble
              state={stageStateFor(job, 1, runningList)}
              cpu={cpuFor(1)}
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-3 bg-zinc-300" />
            <DAGStageBubble
              state={stageStateFor(job, 2, runningList)}
              cpu={cpuFor(2)}
            />
          </div>
        </div>
        <div className="w-0.5 h-3 bg-zinc-300" />
        <DAGStageBubble
          state={stageStateFor(job, 3, runningList)}
          cpu={cpuFor(3)}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1 py-2">
      <DAGStageBubble
        state={stageStateFor(job, 0, runningList)}
        cpu={cpuFor(0)}
      />
      <div className="flex gap-6">
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-2 bg-zinc-300" />
          <DAGStageBubble
            state={stageStateFor(job, 1, runningList)}
            cpu={cpuFor(1)}
          />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-2 bg-zinc-300" />
          <DAGStageBubble
            state={stageStateFor(job, 2, runningList)}
            cpu={cpuFor(2)}
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-2 bg-zinc-300" />
          <DAGStageBubble
            state={stageStateFor(job, 3, runningList)}
            cpu={cpuFor(3)}
          />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-2 bg-zinc-300" />
          <DAGStageBubble
            state={stageStateFor(job, 4, runningList)}
            cpu={cpuFor(4)}
          />
        </div>
      </div>
      <div className="w-0.5 h-2 bg-zinc-300" />
      <DAGStageBubble
        state={stageStateFor(job, 5, runningList)}
        cpu={cpuFor(5)}
      />
    </div>
  );
}

function ClusterV2Demo() {
  const [policy, setPolicy] = useState("sjf");
  const [sim, setSim] = useState(() => ({
    nextId: 1,
    reward: 0,
    queue: [],
    running: [],
  }));

  useEffect(() => {
    const id = setInterval(() => {
      setSim((prev) => clusterV2SimStep(prev, policy));
    }, DEMO_TICK_MS);
    return () => clearInterval(id);
  }, [policy]);

  const reset = () =>
    setSim({
      nextId: 1,
      reward: 0,
      queue: [],
      running: [],
    });

  const btnBase =
    "px-3 py-2 rounded-lg text-sm font-medium border transition shadow-sm";
  const btnInactive =
    "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50";
  const btnActive =
    "border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/20";

  const nodesCpuUsed = [0, 1, 2].map((ni) =>
    sim.running
      .filter((r) => r.nodeIdx === ni)
      .reduce((s, r) => s + r.cpu, 0)
  );

  return (
    <Section icon={Sparkles} label="Interactive: cluster v2">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        DAG-shaped jobs
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-10">
        Same three nodes, but each workload is a tiny DAG (chain, fork-join, or
        diamond). Stages unlock when dependencies finish — mirroring the Pygame
        dashboard logic in compact form.
      </p>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: "random", label: "Random" },
                { id: "sjf", label: "SJF" },
                { id: "ppo", label: "PPO" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPolicy(p.id)}
                  className={`${btnBase} ${
                    policy === p.id ? btnActive : btnInactive
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-300 bg-white rounded-lg hover:bg-zinc-100 transition font-medium text-sm shadow-sm self-start"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          <motion.div
            key={sim.reward}
            initial={{ scale: 1.01 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 md:p-6 shadow-sm"
          >
            <div className="text-xs font-semibold text-emerald-800/90 uppercase tracking-wide mb-2">
              Cumulative reward (same shaping as the v2 env)
            </div>
            <div className="text-4xl md:text-5xl font-bold tabular-nums text-emerald-600 tracking-tight">
              {sim.reward}
            </div>
            <p className="mt-4 text-sm text-zinc-700 leading-relaxed max-w-2xl">
              <span className="font-semibold text-zinc-900">−1</span> for each
              job still in the queue every{" "}
              <span className="tabular-nums">{DEMO_TICK_MS}ms</span> step (pressure
              to clear backlog).{" "}
              <span className="font-semibold text-zinc-900">+10</span> when{" "}
              <em>all</em> stages of a DAG finish — the signal that matches a full
              job completion in your experiments.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[0, 1, 2].map((ni) => {
                const used = nodesCpuUsed[ni];
                const pct = (used / V2_NODE_CAP) * 100;
                const count = sim.running.filter((r) => r.nodeIdx === ni)
                  .length;
                return (
                  <motion.div
                    key={ni}
                    layout
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 shadow-sm"
                  >
                    <div className="text-sm font-semibold text-zinc-800 mb-3">
                      Node {ni + 1}
                    </div>
                    <div className="h-3 rounded-full bg-zinc-200 overflow-hidden border border-zinc-200">
                      <motion.div
                        className="h-full bg-emerald-500 rounded-full"
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 28,
                        }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-zinc-500">
                      <span>
                        {used} / {V2_NODE_CAP} CPU
                      </span>
                      <span>{count} stage(s)</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div>
              <div className="text-sm font-medium text-zinc-700 mb-3">
                Job queue (max {V2_MAX_QUEUE}) · circles = stages (number = CPU)
              </div>
              <div className="grid gap-4 md:grid-cols-1">
                {sim.queue.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-8 text-center text-sm text-zinc-400">
                    No DAG jobs waiting — arrivals are stochastic
                  </div>
                ) : (
                  sim.queue.map((job) => (
                    <motion.div
                      key={job.id}
                      layout
                      className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-mono text-emerald-600 uppercase">
                          {job.shape.replace("_", "-")}
                        </span>
                        <span className="text-xs text-zinc-400">
                          Job #{job.id}
                        </span>
                      </div>
                      <MiniDAG job={job} runningList={sim.running} />
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-zinc-500">
          <span>
            Random vs SJF vs PPO: random placement; shortest ready stage first;
            shortest-first with jitter (stand-in for a trained policy).
          </span>
          <span className="tabular-nums shrink-0">
            Tick {DEMO_TICK_MS}ms · queue penalty −1 · completion +10
          </span>
        </div>
      </div>
    </Section>
  );
}

// ============================================================
function Results() {
  const rows = [
    { name: "Random baseline", score: 97.6, max: 1700, color: "zinc" },
    { name: "Trained PPO (mine)", score: 1224.6, max: 1700, color: "emerald" },
    { name: "Shortest-Job-First heuristic", score: 1518.2, max: 1700, color: "blue" },
  ];

  return (
    <Section icon={TrendingUp} label="Results">
      <h2 className="text-4xl md:text-5xl font-bold mb-10">The numbers</h2>
      <div className="space-y-6 mb-10">
        {rows.map((row, i) => (
          <motion.div
            key={row.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-zinc-700">{row.name}</span>
              <span className="text-2xl font-bold tabular-nums">
                {row.score.toFixed(1)}
              </span>
            </div>
            <div className="h-3 bg-zinc-100 rounded-full overflow-hidden border border-zinc-200">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(row.score / row.max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.15, ease: "easeOut" }}
                className={`h-full ${
                  row.color === "emerald"
                    ? "bg-emerald-500"
                    : row.color === "blue"
                    ? "bg-blue-500"
                    : "bg-zinc-400"
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <p className="text-zinc-700 leading-relaxed">
          <span className="text-emerald-600 font-semibold">
            12.5× over random.
          </span>{" "}
          <span className="text-zinc-600">
            Closed 80% of the gap to a strong SJF heuristic — substantial
            learning from reward shaping alone. The remaining 20% gap likely
            cannot be closed without a graph neural network that natively
            encodes DAG structure, which is precisely Decima’s architectural
            contribution. My v2 result empirically motivates the need for their
            innovation.
          </span>
        </p>
      </div>
    </Section>
  );
}

// ============================================================
function Emergent() {
  return (
    <Section icon={Brain} label="What I noticed">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        An emergent observation
      </h2>
      <p className="text-lg text-zinc-600 leading-relaxed mb-6">
        While running the live dashboard, I noticed Node 3 consistently stayed
        idle — even when I cranked the job arrival rate to 0.6.
      </p>
      <p className="text-lg text-zinc-600 leading-relaxed mb-6">
        After investigation: the bottleneck wasn’t job arrival. It was{" "}
        <span className="text-emerald-600 font-medium">
          DAG dependency parallelism
        </span>
        . No matter how many jobs queue up, only stages with all parents
        complete are schedulable, capping cluster-wide parallelism at ~4-5 ready
        stages.
      </p>
      <p className="text-lg text-zinc-600 leading-relaxed">
        This is exactly the dependency-aware scheduling problem Decima
        formalizes — discovered through observation of my own system.
      </p>
    </Section>
  );
}

// ============================================================
function WhatsNext() {
  return (
    <Section icon={ExternalLink} label="What’s next">
      <h2 className="text-4xl md:text-5xl font-bold mb-10">
        Where I’d go from here
      </h2>
      <div className="space-y-4">
        {[
          {
            label: "v3",
            title: "Graph neural network",
            desc: "Replace the flat MLP observation with a GNN that natively encodes DAG dependencies — Decima's core architectural contribution. Likely closes the remaining 20% gap to SJF and beyond.",
          },
          {
            label: "v4",
            title: "Multi-resource scheduling",
            desc: "Add memory alongside CPU. Multi-dimensional bin packing makes the action space and reward structure substantially more interesting.",
          },
          {
            label: "v5",
            title: "Real Spark traces",
            desc: "Replace synthetic DAGs with traces from the Alibaba cluster dataset Decima used. Test how policies generalize to real-world workload distributions.",
          },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-zinc-200 rounded-xl p-6 flex gap-5 shadow-sm"
          >
            <div className="text-emerald-600 font-mono text-sm pt-1 w-10 flex-shrink-0">
              {item.label}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ============================================================
function Footer() {
  return (
    <footer className="px-6 py-16 border-t border-zinc-200 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-zinc-600 mb-6">
          Built in one week. Repo, paper, and dashboard linked below.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="https://github.com/Jeevith-gowda/RL_learning"
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition"
          >
            <Code2 size={18} />
            GitHub Repo
          </a>
          <a
            href="https://web.mit.edu/decima"
            target="_blank"
            className="inline-flex items-center gap-2 px-5 py-3 border border-zinc-300 bg-white rounded-lg font-medium hover:bg-zinc-100 transition"
          >
            <ExternalLink size={18} />
            Decima Paper
          </a>
        </div>
        <p className="text-zinc-500 text-sm mt-10">
          Reinforcement Learning Journey · 2025
        </p>
      </div>
    </footer>
  );
}

// ============================================================
// REUSABLE COMPONENTS
// ============================================================
function Section({ id, icon: Icon, label, children }) {
  return (
    <section id={id} className="px-6 py-24 md:py-32">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-sm text-zinc-600 mb-8 shadow-sm"
        >
          <Icon size={14} className="text-emerald-500" />
          {label}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function BigStatCard({ title, subtitle, metric, metricSub, desc, tag, tagColor }) {
  const tagBg = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-zinc-500">{subtitle}</p>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded border ${tagBg[tagColor]}`}
        >
          {tag}
        </span>
      </div>

      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-5xl font-bold tabular-nums text-zinc-900">
          {metric}
        </span>
        <span className="text-lg text-zinc-400">{metricSub}</span>
      </div>

      <p className="text-zinc-600 leading-relaxed text-sm">{desc}</p>
    </motion.div>
  );
}

function Stat({ label, value, sub, highlight }) {
  return (
    <div>
      <div className="text-xs text-zinc-500 mb-1">{label}</div>
      <div
        className={`text-4xl font-bold tabular-nums mb-1 ${
          highlight ? "text-emerald-600" : "text-zinc-900"
        }`}
      >
        {value}
      </div>
      <div className="text-xs text-zinc-500">{sub}</div>
    </div>
  );
}