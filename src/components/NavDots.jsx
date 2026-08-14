export default function NavDots({ total, activeCard, onDotClick }) {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {Array.from({ length: total }).map((_, i) => {
        const isActive = i === activeCard;
        return (
          <button
            key={i}
            aria-label={`카드 ${i + 1}로 이동`}
            onClick={() => onDotClick(i)}
            className={`rounded-full transition-all duration-300 ${
              isActive
                ? 'w-3 h-3 bg-gold ring-2 ring-gold/40 ring-offset-2 ring-offset-app-bg'
                : 'w-1.5 h-1.5 bg-text-muted/50 hover:bg-gold/60'
            }`}
          />
        );
      })}
    </div>
  );
}
