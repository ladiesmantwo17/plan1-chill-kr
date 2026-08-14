import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const ITEMS = [
  { label: '진행', value: '칩과 카드를 꺼내 테라스에서 첫 포커 라운드 시작' },
  { label: '타이밍', value: '저녁 식사 직후' },
  { label: '분위기', value: '가볍게, 그러나 진지하게' },
];

export default function Card04({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          04 / 08
        </motion.p>

        {/* poker chip stack + cards */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
          <svg viewBox="0 0 380 150" className="w-full h-auto" fill="none">
            {/* chip stack */}
            <g transform="translate(60,50)">
              {[0, 1, 2, 3].map((i) => (
                <ellipse
                  key={i}
                  cx="40"
                  cy={70 - i * 10}
                  rx="38"
                  ry="12"
                  fill={i % 2 === 0 ? 'rgba(201,168,76,0.35)' : 'rgba(240,237,230,0.12)'}
                  stroke="rgba(201,168,76,0.6)"
                  strokeWidth="1.5"
                />
              ))}
            </g>
            {/* two cards */}
            <g transform="translate(210,25) rotate(-8)">
              <rect x="0" y="0" width="70" height="98" rx="8" fill="#0c0c15" stroke="rgba(201,168,76,0.55)" strokeWidth="2" />
              <circle cx="35" cy="49" r="14" fill="none" stroke="#c9a84c" strokeWidth="2" />
              <path d="M35 35 L35 63 M23 49 L47 49" stroke="#c9a84c" strokeWidth="2" />
            </g>
            <g transform="translate(250,20) rotate(8)">
              <rect x="0" y="0" width="70" height="98" rx="8" fill="#0c0c15" stroke="rgba(201,168,76,0.55)" strokeWidth="2" />
              <path d="M35 34 L44 52 L35 70 L26 52 Z" fill="#c9a84c" opacity="0.7" />
            </g>
          </svg>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-snug text-text-primary mb-2"
        >
          디너가 소화되는 동안, <span className="gold-text">첫 포커 판</span>
        </motion.h2>

        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 space-y-4">
          {ITEMS.map((item) => (
            <div key={item.label} className="glass-card rounded-xl px-4 py-3">
              <span className="text-xs tracking-widest text-gold/60 font-medium">{item.label}</span>
              <p className="text-sm text-text-primary mt-1">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
