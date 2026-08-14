import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const ITEMS = [
  { label: '이동', value: '볼링 & 다트 몇 라운드로 장소 이동' },
  { label: '목적', value: '활동성 추가 + 가벼운 라이벌 구도' },
  { label: '효과', value: '앉아있던 밤에 리듬 전환' },
];

export default function Card05({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          05 / 08
        </motion.p>

        {/* bowling pin + VS + dartboard */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
          <svg viewBox="0 0 380 140" className="w-full h-auto" fill="none">
            {/* bowling pin */}
            <g transform="translate(50,20)">
              <path
                d="M35 0 C45 0 48 12 42 20 C50 30 52 55 46 80 C44 92 26 92 24 80 C18 55 20 30 28 20 C22 12 25 0 35 0 Z"
                fill="rgba(240,237,230,0.1)"
                stroke="rgba(201,168,76,0.55)"
                strokeWidth="2"
              />
              <rect x="20" y="42" width="30" height="6" fill="#c9a84c" opacity="0.5" />
              <rect x="20" y="52" width="30" height="4" fill="#c9a84c" opacity="0.3" />
            </g>
            {/* VS */}
            <text x="190" y="80" textAnchor="middle" fontSize="26" fontWeight="900" fill="#c9a84c" fontFamily="Noto Sans KR">VS</text>
            {/* dartboard */}
            <g transform="translate(255,15)">
              <circle cx="55" cy="55" r="55" fill="rgba(201,168,76,0.05)" stroke="rgba(201,168,76,0.5)" strokeWidth="2" />
              <circle cx="55" cy="55" r="38" fill="none" stroke="rgba(201,168,76,0.4)" strokeWidth="2" />
              <circle cx="55" cy="55" r="22" fill="none" stroke="rgba(201,168,76,0.4)" strokeWidth="2" />
              <circle cx="55" cy="55" r="7" fill="#c9a84c" opacity="0.7" />
              <line x1="15" y1="60" x2="45" y2="57" stroke="#f0ede6" strokeWidth="1.5" />
              <line x1="70" y1="20" x2="58" y2="48" stroke="#f0ede6" strokeWidth="1.5" />
            </g>
          </svg>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-snug text-text-primary mb-2"
        >
          밖으로 나가 <span className="gold-text">몸을 움직일 시간</span>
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
