import { motion } from 'framer-motion';

/* Live animated bespoke visuals for each real CV experience role */

const NetworkVisual = () => {
  const nodes = [
    { cx: 65, cy: 110, label: 'FW' },
    { cx: 165, cy: 65, label: 'CORE-1' },
    { cx: 165, cy: 155, label: 'CORE-2' },
    { cx: 280, cy: 55, label: 'SW-A' },
    { cx: 280, cy: 110, label: 'SW-B' },
    { cx: 280, cy: 165, label: 'AP' },
  ];
  const links = [
    [0, 1], [0, 2], [1, 2], [1, 3], [1, 4], [2, 4], [2, 5],
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-surface overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-subtle uppercase z-10">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          NOC · LIVE TOPOLOGY
        </span>
        <span className="text-ink font-semibold">99.98% SLA</span>
      </div>

      <svg viewBox="0 0 345 215" className="w-full h-[180px] sm:h-[205px] my-1">
        {links.map(([a, b], i) => {
          const n1 = nodes[a];
          const n2 = nodes[b];
          return (
            <g key={i}>
              <line
                x1={n1.cx}
                y1={n1.cy}
                x2={n2.cx}
                y2={n2.cy}
                stroke="currentColor"
                className="text-line-strong"
                strokeWidth="1.5"
              />
              <motion.circle
                r="3"
                className="fill-ink"
                initial={{ cx: n1.cx, cy: n1.cy, opacity: 0 }}
                animate={{
                  cx: [n1.cx, n2.cx],
                  cy: [n1.cy, n2.cy],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2.1 + (i % 3) * 0.4,
                  repeat: Infinity,
                  delay: i * 0.35,
                  ease: 'linear',
                }}
              />
            </g>
          );
        })}

        {nodes.map((n, i) => (
          <g key={n.label}>
            <motion.circle
              cx={n.cx}
              cy={n.cy}
              r="22"
              fill="none"
              stroke="currentColor"
              className="text-subtle/40"
              strokeWidth="1"
              animate={{ r: [16, 26, 16], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.3 }}
            />
            <circle
              cx={n.cx}
              cy={n.cy}
              r="16"
              className="fill-surface-elevated stroke-line-strong"
              strokeWidth="1.5"
            />
            <text
              x={n.cx}
              y={n.cy + 3.5}
              textAnchor="middle"
              className="fill-ink text-[8px] font-mono font-semibold"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-line text-[10px] font-mono">
        <div><span className="text-subtle block">LATENCY</span><span className="text-ink font-semibold">12.4 ms</span></div>
        <div><span className="text-subtle block">LOSS</span><span className="text-ink font-semibold">0.02%</span></div>
        <div><span className="text-subtle block">STATUS</span><span className="text-emerald-500 dark:text-emerald-400 font-semibold">HEALTHY</span></div>
      </div>
    </div>
  );
};

const PipelineVisual = () => {
  const steps = ['SCRAPE', 'CLEAN', 'SQL ETL', 'MODEL'];
  const bars = [42, 68, 55, 86, 62, 94, 73, 88, 60, 79];

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-surface overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-subtle uppercase">
        <span>PYTHON · SQL · ETL FLOW</span>
        <span className="text-ink">LIVE</span>
      </div>

      {/* Animated stage pills */}
      <div className="flex items-center justify-between gap-1.5 my-5">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <motion.div
              animate={{
                scale: [1, 1.07, 1],
                borderColor: ['var(--border)', 'var(--text)', 'var(--border)'],
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                delay: i * 0.75,
              }}
              className="px-2.5 py-2 rounded-lg bg-surface-elevated border border-line text-[9px] sm:text-[10px] font-mono font-semibold text-ink whitespace-nowrap"
            >
              {step}
            </motion.div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px bg-line mx-1 relative overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 w-1/2 bg-ink"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Animated throughput chart */}
      <div className="flex items-end gap-1.5 h-24 pt-2">
        {bars.map((val, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-sm bg-ink/80"
            animate={{ height: [`${val * 0.5}%`, `${val}%`, `${val * 0.65}%`] }}
            transition={{
              duration: 2.2 + (i % 4) * 0.35,
              repeat: Infinity,
              repeatType: 'mirror',
              delay: i * 0.12,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-line text-[10px] font-mono text-subtle">
        <span>Pandas · NumPy · BeautifulSoup</span>
        <span className="text-ink font-semibold">BERT · PyTorch</span>
      </div>
    </div>
  );
};

const EvalVisual = () => {
  const rubrics = [
    { label: 'FACTUAL ACCURACY', score: 96 },
    { label: 'BILINGUAL FLUENCY (ID/EN)', score: 94 },
    { label: 'RUBRIC ADHERENCE', score: 98 },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-surface overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-subtle uppercase">
        <span>LLM EVALUATION · QA RUBRIC</span>
        <span className="text-ink font-semibold">ID / EN</span>
      </div>

      <div className="grid grid-cols-2 gap-3 my-4">
        {['Response A', 'Response B'].map((label, idx) => (
          <motion.div
            key={label}
            animate={idx === 0 ? { y: [0, -3, 0] } : { y: [0, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className={`p-3.5 rounded-xl border ${
              idx === 0
                ? 'bg-surface-elevated border-line-strong'
                : 'bg-canvas/60 border-line opacity-75'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[9px] text-subtle uppercase">{label}</span>
              <span className={`text-[9px] font-mono font-semibold ${idx === 0 ? 'text-emerald-500 dark:text-emerald-400' : 'text-subtle'}`}>
                {idx === 0 ? 'PREFERRED' : 'RANK #2'}
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 rounded-full bg-ink/70 w-full" />
              <div className="h-1.5 rounded-full bg-ink/35 w-4/5" />
              <div className="h-1.5 rounded-full bg-ink/20 w-3/5" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-2.5 pt-2 border-t border-line">
        {rubrics.map((r, i) => (
          <div key={r.label}>
            <div className="flex justify-between text-[9px] font-mono mb-1">
              <span className="text-subtle">{r.label}</span>
              <span className="text-ink font-semibold">{r.score}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-line overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-ink"
                initial={{ width: '0%' }}
                whileInView={{ width: `${r.score}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ResearchVisual = () => (
  <div className="relative w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-surface overflow-hidden">
    <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-subtle uppercase">
      <span>NLP & MQTT/TLS BENCHMARK</span>
      <span className="text-ink font-semibold">ESP32</span>
    </div>

    <svg viewBox="0 0 340 120" className="w-full h-[135px] my-2">
      <line x1="0" y1="60" x2="340" y2="60" stroke="currentColor" className="text-line" strokeDasharray="4 4" />
      <motion.path
        d="M0 72 Q 35 28, 70 60 T 140 52 T 210 70 T 280 38 T 340 60"
        fill="none"
        stroke="currentColor"
        className="text-ink"
        strokeWidth="2.2"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0.6] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M0 84 Q 40 55, 80 76 T 160 66 T 240 82 T 340 72"
        fill="none"
        stroke="currentColor"
        className="text-subtle"
        strokeWidth="1.4"
        strokeDasharray="3 3"
        animate={{ x: [0, -14, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>

    <div className="space-y-2 pt-3 border-t border-line">
      <div className="flex items-center gap-2 text-[9px] font-mono text-subtle">
        <span className="w-20">SENTIMENT</span>
        <div className="flex-1 h-2 rounded-full bg-line flex overflow-hidden">
          <motion.div className="bg-ink h-full" animate={{ width: ['58%', '64%', '60%'] }} transition={{ duration: 3.2, repeat: Infinity }} />
          <motion.div className="bg-subtle h-full" animate={{ width: ['24%', '21%', '23%'] }} transition={{ duration: 3.2, repeat: Infinity }} />
          <div className="bg-line-strong h-full flex-1" />
        </div>
        <span className="text-ink font-semibold">IJCS</span>
      </div>
      <div className="flex justify-between text-[9px] font-mono text-subtle">
        <span>KNN · Naive Bayes · XGBoost · BERT</span>
        <span className="text-ink">2022–2024</span>
      </div>
    </div>
  </div>
);

const ElectricalVisual = () => (
  <div className="relative w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-surface overflow-hidden">
    <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-subtle uppercase">
      <span>CAMPUS POWER · DIAGNOSTICS</span>
      <span className="text-emerald-500 dark:text-emerald-400 font-semibold">STABLE</span>
    </div>

    <div className="my-4 p-4 rounded-xl border border-line bg-surface-elevated flex items-center justify-between">
      <div>
        <div className="font-mono text-[9px] text-subtle uppercase mb-1">VOLTAGE LOAD</div>
        <motion.div
          animate={{ opacity: [1, 0.72, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="font-display font-bold text-3xl text-ink tabular-nums"
        >
          220.4 V
        </motion.div>
      </div>
      <svg viewBox="0 0 120 48" className="w-28 h-12">
        <motion.path
          d="M0 24 L20 24 L28 8 L38 40 L48 16 L58 32 L68 24 L120 24"
          fill="none"
          stroke="currentColor"
          className="text-ink"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>

    <div className="grid grid-cols-4 gap-2 pt-3 border-t border-line">
      {['PNL-1', 'PNL-2', 'UPS', 'HVAC'].map((unit, i) => (
        <div key={unit} className="p-2 rounded-lg bg-canvas border border-line text-center">
          <motion.span
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4 }}
            className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mb-1"
          />
          <div className="font-mono text-[9px] text-muted">{unit}</div>
        </div>
      ))}
    </div>
  </div>
);

const FiberVisual = () => (
  <div className="relative w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-surface overflow-hidden">
    <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-subtle uppercase">
      <span>FIBER OPTIC · LAST-MILE</span>
      <span className="text-ink font-semibold">FTTH</span>
    </div>

    <div className="my-5 space-y-3.5">
      {[0, 1, 2, 3, 4].map((lane) => (
        <div key={lane} className="h-[2px] w-full bg-line relative overflow-hidden rounded-full">
          <motion.div
            className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-ink to-transparent"
            animate={{ x: ['-100%', '350%'] }}
            transition={{
              duration: 1.9 + lane * 0.32,
              repeat: Infinity,
              delay: lane * 0.25,
              ease: 'linear',
            }}
          />
        </div>
      ))}
    </div>

    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-line text-[10px] font-mono">
      <div><span className="text-subtle block">OPTICAL RX</span><span className="text-ink font-semibold">-18.2 dBm</span></div>
      <div><span className="text-subtle block">LINKS</span><span className="text-ink font-semibold">FTTH / ONT</span></div>
      <div><span className="text-subtle block">REGION</span><span className="text-ink font-semibold">Bima, NTB</span></div>
    </div>
  </div>
);

const ExperienceVisual = ({ type }) => {
  const map = {
    network: NetworkVisual,
    pipeline: PipelineVisual,
    eval: EvalVisual,
    research: ResearchVisual,
    electrical: ElectricalVisual,
    fiber: FiberVisual,
  };
  const Comp = map[type] || NetworkVisual;

  return (
    <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-line hover:border-line-strong transition-colors shadow-sm">
      <Comp />
    </div>
  );
};

export default ExperienceVisual;
