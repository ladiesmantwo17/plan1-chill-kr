import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const ITEMS = [
  { label: '메뉴', value: '신선한 스시 & 사시미로 저녁 전환' },
  { label: '페어링', value: '묵직한 위스키 한 병' },
  { label: '목적', value: '디너 분위기를 한 단계 끌어올리기' },
];

export default function Card03({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          03 / 08
        </motion.p>

        {/* sushi + whiskey with mood transition arrow */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
          <svg viewBox="0 0 380 130" className="w-full h-auto" fill="none">
            {/* sushi plate */}
            <g transform="translate(30,40)">
              <ellipse cx="45" cy="55" rx="55" ry="14" fill="rgba(201,168,76,0.08)" stroke="rgba(201,168,76,0.4)" strokeWidth="1.5" />
              <rect x="10" y="20" width="18" height="26" rx="4" fill="rgba(232,201,122,0.35)" />
              <rect x="34" y="16" width="18" height="30" rx="4" fill="rgba(201,168,76,0.45)" />
              <rect x="58" y="22" width="18" height="24" rx="4" fill="rgba(232,201,122,0.3)" />
              <rect x="14" y="24" width="10" height="6" fill="#f87171" opacity="0.6" />
              <rect x="38" y="20" width="10" height="6" fill="#f87171" opacity="0.5" />
            </g>
            {/* arrow with labels */}
            <text x="190" y="55" textAnchor="middle" fontSize="11" fill="#6a6878" fontFamily="Noto Sans KR">맥주</text>
            <line x1="165" y1="60" x2="220" y2="60" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" markerEnd="url(#arrow3)" />
            <text x="245" y="55" textAnchor="middle" fontSize="11" fill="#e8c97a" fontFamily="Noto Sans KR">위스키</text>
            <defs>
              <marker id="arrow3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" fill="rgba(201,168,76,0.6)" />
              </marker>
            </defs>
            {/* whiskey glass */}
            <g transform="translate(280,35)">
              <path d="M0 0 L60 0 L52 65 L8 65 Z" fill="rgba(201,168,76,0.1)" stroke="rgba(201,168,76,0.55)" strokeWidth="2" />
              <path d="M8 42 L52 42 L47 65 L13 65 Z" fill="rgba(201,168,76,0.35)" />
              <circle cx="22" cy="32" r="6" fill="rgba(201,168,76,0.2)" />
            </g>
          </svg>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-snug text-text-primary mb-2"
        >
          스시, 사시미, 그리고 <span className="gold-text">위스키 한 병</span>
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
