import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card07({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-xs tracking-widest text-gold/40 font-medium mb-6">
          07 / 08
        </motion.p>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-snug text-text-primary mb-8"
        >
          <span className="gold-text">마리오카트 토너먼트</span> vs 파이널 포커
        </motion.h2>

        {/* split layout: controller vs poker chips */}
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="grid grid-cols-2 gap-3 mb-8">
          <div className="glass-card rounded-2xl p-4 flex flex-col items-center gap-3">
            <svg viewBox="0 0 100 70" className="w-full h-auto" fill="none">
              <rect x="10" y="15" width="80" height="40" rx="20" fill="rgba(74,143,255,0.1)" stroke="rgba(74,143,255,0.5)" strokeWidth="2" />
              <circle cx="30" cy="35" r="4" fill="#4a8fff" opacity="0.7" />
              <line x1="22" y1="35" x2="38" y2="35" stroke="#4a8fff" strokeWidth="2" opacity="0.7" />
              <line x1="30" y1="27" x2="30" y2="43" stroke="#4a8fff" strokeWidth="2" opacity="0.7" />
              <circle cx="65" cy="30" r="5" fill="#4a8fff" opacity="0.5" />
              <circle cx="78" cy="40" r="5" fill="#4a8fff" opacity="0.5" />
            </svg>
            <p className="text-sm text-text-primary text-center">스크린 앞<br />마리오카트 토너먼트</p>
          </div>
          <div className="glass-card rounded-2xl p-4 flex flex-col items-center gap-3">
            <svg viewBox="0 0 100 70" className="w-full h-auto" fill="none">
              {[0, 1, 2].map((i) => (
                <ellipse
                  key={i}
                  cx="50"
                  cy={55 - i * 10}
                  rx="34"
                  ry="10"
                  fill={i % 2 === 0 ? 'rgba(201,168,76,0.4)' : 'rgba(240,237,230,0.12)'}
                  stroke="rgba(201,168,76,0.6)"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
            <p className="text-sm text-text-primary text-center">테라스<br />밤공기 속 마지막 포커</p>
          </div>
        </motion.div>

        <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-base text-text-muted text-center">
          선택은 각자, 밤은 끝까지 계속된다
        </motion.p>
      </motion.div>
    </section>
  );
}
