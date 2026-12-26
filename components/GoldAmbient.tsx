type Variant = "about" | "expertise" | "process" | "faq" | "contact";

export function GoldAmbient({ variant, particles = 10 }: { variant: Variant; particles?: number }) {
  return (
    <div className={`ambient ambient-${variant}`} aria-hidden="true">
      <span className="ambient-orb ambient-orb-a" />
      <span className="ambient-orb ambient-orb-b" />
      <span className="ambient-beam" />
      <span className="ambient-beam ambient-beam-b" />
      <span className="ambient-dust">
        {Array.from({ length: particles }, (_, i) => (
          <i
            key={i}
            style={
              {
                "--x": `${(i * 37 + 7) % 100}%`,
                "--y": `${(i * 53 + 21) % 100}%`,
                "--d": `${((i * 0.9) % 7).toFixed(1)}s`,
                "--s": `${2 + (i % 3)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
    </div>
  );
}
