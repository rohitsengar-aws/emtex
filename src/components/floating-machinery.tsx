export function FloatingMachinery() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Gear 1 - top left */}
      <div
        className="absolute opacity-[0.12]"
        style={{
          top: "12%",
          left: "8%",
          animation: "float-gear 18s ease-in-out infinite",
        }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" className="text-foreground" />
          <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" className="text-foreground" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            const x1 = 24 + Math.cos(rad) * 10;
            const y1 = 24 + Math.sin(rad) * 10;
            const x2 = 24 + Math.cos(rad) * 18;
            const y2 = 24 + Math.sin(rad) * 18;
            return (
              <line
                key={a}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-foreground"
              />
            );
          })}
        </svg>
      </div>

      {/* Gear 2 - mid right, rotating opposite */}
      <div
        className="absolute opacity-[0.10]"
        style={{
          top: "28%",
          right: "12%",
          animation: "float-gear-reverse 22s ease-in-out infinite",
        }}
      >
        <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" className="text-foreground" />
          <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" className="text-foreground" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            const x1 = 24 + Math.cos(rad) * 10;
            const y1 = 24 + Math.sin(rad) * 10;
            const x2 = 24 + Math.cos(rad) * 18;
            const y2 = 24 + Math.sin(rad) * 18;
            return (
              <line
                key={a}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-foreground"
              />
            );
          })}
        </svg>
      </div>

      {/* Gear 3 - bottom left */}
      <div
        className="absolute opacity-[0.08]"
        style={{
          bottom: "18%",
          left: "15%",
          animation: "float-gear 25s ease-in-out infinite 3s",
        }}
      >
        <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" className="text-foreground" />
          <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.5" className="text-foreground" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const rad = (a * Math.PI) / 180;
            const x1 = 24 + Math.cos(rad) * 10;
            const y1 = 24 + Math.sin(rad) * 10;
            const x2 = 24 + Math.cos(rad) * 18;
            const y2 = 24 + Math.sin(rad) * 18;
            return (
              <line
                key={a}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-foreground"
              />
            );
          })}
        </svg>
      </div>

      {/* Spark 1 */}
      <div
        className="absolute opacity-[0.25]"
        style={{
          top: "20%",
          left: "35%",
          animation: "float-spark 12s ease-in-out infinite",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5Z" fill="currentColor" className="text-brand" />
        </svg>
      </div>

      {/* Spark 2 */}
      <div
        className="absolute opacity-[0.20]"
        style={{
          top: "55%",
          right: "25%",
          animation: "float-spark 15s ease-in-out infinite 2s",
        }}
      >
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
          <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5Z" fill="currentColor" className="text-brand" />
        </svg>
      </div>

      {/* Spark 3 */}
      <div
        className="absolute opacity-[0.18]"
        style={{
          bottom: "25%",
          left: "45%",
          animation: "float-spark 10s ease-in-out infinite 1s",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
          <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5Z" fill="currentColor" className="text-brand" />
        </svg>
      </div>

      {/* Bolt / Hex nut 1 */}
      <div
        className="absolute opacity-[0.10]"
        style={{
          top: "8%",
          right: "30%",
          animation: "float-drift 20s ease-in-out infinite",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-foreground"
          />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1" className="text-foreground" />
        </svg>
      </div>

      {/* Bolt / Hex nut 2 */}
      <div
        className="absolute opacity-[0.08]"
        style={{
          bottom: "12%",
          right: "8%",
          animation: "float-drift 24s ease-in-out infinite 4s",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-foreground"
          />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1" className="text-foreground" />
        </svg>
      </div>

      {/* Small dot / weld spark 1 */}
      <div
        className="absolute h-1.5 w-1.5 rounded-full bg-brand opacity-[0.30]"
        style={{
          top: "35%",
          left: "22%",
          animation: "float-drift 14s ease-in-out infinite 1.5s",
        }}
      />

      {/* Small dot / weld spark 2 */}
      <div
        className="absolute h-1 w-1 rounded-full bg-brand opacity-[0.25]"
        style={{
          top: "60%",
          left: "5%",
          animation: "float-drift 16s ease-in-out infinite 3s",
        }}
      />

      {/* Small dot / weld spark 3 */}
      <div
        className="absolute h-2 w-2 rounded-full bg-brand opacity-[0.20]"
        style={{
          top: "15%",
          right: "5%",
          animation: "float-drift 18s ease-in-out infinite 5s",
        }}
      />

      {/* Crosshairs / precision marker */}
      <div
        className="absolute opacity-[0.10]"
        style={{
          top: "45%",
          right: "40%",
          animation: "float-gear-reverse 28s ease-in-out infinite 2s",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1" className="text-foreground" />
          <line x1="16" y1="2" x2="16" y2="8" stroke="currentColor" strokeWidth="1" className="text-foreground" />
          <line x1="16" y1="24" x2="16" y2="30" stroke="currentColor" strokeWidth="1" className="text-foreground" />
          <line x1="2" y1="16" x2="8" y2="16" stroke="currentColor" strokeWidth="1" className="text-foreground" />
          <line x1="24" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="1" className="text-foreground" />
        </svg>
      </div>
    </div>
  );
}
