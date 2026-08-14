import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const LIGHTS = [
  { cx: 40, cy: 30 }, { cx: 90, cy: 45 }, { cx: 140, cy: 25 },
  { cx: 190, cy: 48 }, { cx: 240, cy: 28 }, { cx: 290, cy: 44 },
  { cx: 340, cy: 26 },
];

export default function Card01({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full relative z-10"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <p className="text-xs tracking-widest text-gold/40 font-medium mb-6">01 / 08</p>
        </motion.div>

        {/* string lights + whiskey glass illustration */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-10">
          <svg viewBox="0 0 380 160" className="w-full h-auto" fill="none">
            <path
              d="M10 20 Q95 70 190 20 T370 20"
              stroke="rgba(201,168,76,0.35)"
              strokeWidth="1.5"
              fill="none"
            />
            {LIGHTS.map((l, i) => (
              <g key={i}>
                <circle cx={l.cx} cy={l.cy} r="5" fill="#e8c97a" opacity="0.9" />
                <circle cx={l.cx} cy={l.cy} r="10" fill="#e8c97a" opacity="0.15" />
              </g>
            ))}
            {/* whiskey glass silhouette */}
            <g transform="translate(150,55)">
              <path
                d="M0 0 L80 0 L68 90 L12 90 Z"
                fill="rgba(201,168,76,0.08)"
                stroke="rgba(201,168,76,0.5)"
                strokeWidth="2"
              />
              <path d="M12 60 L68 60 L61 90 L19 90 Z" fill="rgba(201,168,76,0.3)" />
              <circle cx="30" cy="45" r="8" fill="rgba(201,168,76,0.25)" />
              <circle cx="52" cy="52" r="6" fill="rgba(201,168,76,0.2)" />
            </g>
          </svg>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-5xl font-black leading-tight gold-text mb-4"
        >
          클럽 대신,
          <br />
          테라스
        </motion.h1>

        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-base text-text-muted">
          밖으로 나가지 않아도 밤은 완벽해질 수 있다
        </motion.p>
      </motion.div>
    </section>
  );
}
