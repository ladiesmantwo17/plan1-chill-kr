import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const ITEMS = [
  { label: '장소', value: '하우스 테라스' },
  { label: '음료', value: '아이스콜드 맥주' },
  { label: '분위기', value: '다들 도착하는 대로 자연스럽게 합류' },
  { label: '목적', value: '바쁜 하루를 내려놓고 텐션을 맞추는 시간' },
];

export default function Card02({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          02 / 08
        </motion.p>

        {/* beer bottles on terrace railing with blurred skyline */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
          <svg viewBox="0 0 380 140" className="w-full h-auto" fill="none">
            {/* blurred skyline */}
            <g opacity="0.25">
              <rect x="20" y="30" width="18" height="50" fill="#4a8fff" />
              <rect x="45" y="15" width="14" height="65" fill="#4a8fff" />
              <rect x="300" y="20" width="16" height="60" fill="#4a8fff" />
              <rect x="325" y="35" width="20" height="45" fill="#4a8fff" />
            </g>
            {/* railing */}
            <line x1="0" y1="90" x2="380" y2="90" stroke="rgba(201,168,76,0.3)" strokeWidth="2" />
            <line x1="0" y1="105" x2="380" y2="105" stroke="rgba(201,168,76,0.15)" strokeWidth="2" />
            {/* bottles */}
            {[80, 140, 200, 260].map((x, i) => (
              <g key={i} transform={`translate(${x},40)`}>
                <rect x="6" y="0" width="8" height="12" rx="2" fill="rgba(201,168,76,0.5)" />
                <rect x="0" y="12" width="20" height="38" rx="4" fill="rgba(201,168,76,0.35)" stroke="rgba(201,168,76,0.6)" strokeWidth="1.5" />
                <rect x="3" y="20" width="14" height="10" fill="rgba(232,201,122,0.4)" />
              </g>
            ))}
          </svg>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-snug text-text-primary mb-2"
        >
          차가운 맥주로 시작하는 <span className="gold-text">워밍업</span>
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
