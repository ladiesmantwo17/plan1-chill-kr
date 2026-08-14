import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const PHASES = ['맥주', '위스키', '포커', '볼링/다트', '버거', '마리오카트/포커'];

export default function Card08({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full relative z-10"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          08 / 08
        </motion.p>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-4xl font-black leading-tight gold-text mb-8"
        >
          이건 파티가 아니라,
          <br />
          하나의 밤 전체다
        </motion.h2>

        {/* cinematic timeline connecting phases */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
          <svg viewBox="0 0 340 90" className="w-full h-auto" fill="none">
            <motion.path
              d="M15 45 L325 45"
              stroke="#c9a84c"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isActive ? 1 : 0 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
            {PHASES.map((label, i) => {
              const x = 15 + (310 / (PHASES.length - 1)) * i;
              return (
                <g key={label}>
                  <circle cx={x} cy="45" r="4" fill="#e8c97a" />
                  <text
                    x={x}
                    y={i % 2 === 0 ? 30 : 68}
                    textAnchor="middle"
                    fontSize="8"
                    fill="#6a6878"
                    fontFamily="Noto Sans KR"
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-lg text-text-primary leading-relaxed mb-6">
          맥주에서 시작해 새벽 포커로 끝나는,
          <br />
          <span className="gold-text font-semibold">끊기지 않는 하나의 흐름</span>
        </motion.p>

        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-base text-text-muted">
          멀리 안 가도, 이 밤은 완벽하게 채워진다
        </motion.p>
      </motion.div>
    </section>
  );
}
