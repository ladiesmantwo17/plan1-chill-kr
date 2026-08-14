import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const ITEMS = [
  { label: '복귀 메뉴', value: '스매시버거, 프라이, 케이크' },
  { label: '타이밍', value: '자정 무렵의 출출함' },
  { label: '분위기', value: '다시 텐션 업' },
];

export default function Card06({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          06 / 08
        </motion.p>

        {/* burger/fries/cake + midnight clock */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
          <svg viewBox="0 0 380 140" className="w-full h-auto" fill="none">
            {/* clock pointing to midnight */}
            <g transform="translate(160,15)">
              <circle cx="30" cy="30" r="28" fill="rgba(201,168,76,0.06)" stroke="rgba(201,168,76,0.5)" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="12" stroke="#e8c97a" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="16" stroke="#e8c97a" strokeWidth="2" />
              <circle cx="30" cy="30" r="2" fill="#e8c97a" />
              <text x="30" y="8" textAnchor="middle" fontSize="9" fill="#6a6878" fontFamily="Noto Sans KR">12</text>
            </g>
            {/* burger */}
            <g transform="translate(20,70)">
              <path d="M0 18 Q30 -6 60 18 Z" fill="rgba(201,168,76,0.4)" />
              <rect x="0" y="18" width="60" height="6" fill="rgba(74,143,255,0.3)" />
              <rect x="0" y="24" width="60" height="8" fill="rgba(201,168,76,0.5)" />
              <rect x="0" y="32" width="60" height="6" fill="rgba(74,222,128,0.3)" />
              <path d="M0 38 Q30 48 60 38 L60 40 Q30 50 0 40 Z" fill="rgba(232,201,122,0.35)" />
            </g>
            {/* fries */}
            <g transform="translate(110,80)">
              <path d="M0 40 L8 40 L10 5 L-2 5 Z" fill="rgba(201,168,76,0.15)" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" />
              {[0, 4, 8].map((x, i) => (
                <rect key={i} x={x} y={-5 - i * 3} width="3" height={22 + i * 4} fill="#e8c97a" opacity="0.55" />
              ))}
            </g>
            {/* cake slice */}
            <g transform="translate(280,60)">
              <path d="M0 45 L35 45 L17 5 Z" fill="rgba(201,168,76,0.15)" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" />
              <path d="M6 45 L29 45 L26 32 L9 32 Z" fill="rgba(232,201,122,0.35)" />
              <circle cx="17" cy="8" r="2.5" fill="#f87171" opacity="0.7" />
            </g>
          </svg>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-snug text-text-primary mb-2"
        >
          자정, 다시 하우스로 — <span className="gold-text">스매시버거 타임</span>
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
