import {
  CENTER_X,
  CENTER_Y,
  LOOP_RADIUS,
  COLORS,
  TRAIL_DOTS,
  TRAIL_SPACING,
} from "./constants";

type ParticleProps = {
  progress: number;
  visible: boolean;
};

export const Particle: React.FC<ParticleProps> = ({ progress, visible }) => {
  if (!visible) return null;

  const angle = -Math.PI / 2 + progress * 2 * Math.PI;
  const x = CENTER_X + LOOP_RADIUS * Math.cos(angle);
  const y = CENTER_Y + LOOP_RADIUS * Math.sin(angle);

  return (
    <g>
      {Array.from({ length: TRAIL_DOTS }, (_, i) => {
        const trailProgress = progress - (i + 1) * TRAIL_SPACING;
        if (trailProgress < 0) return null;
        const trailAngle = -Math.PI / 2 + trailProgress * 2 * Math.PI;
        const tx = CENTER_X + LOOP_RADIUS * Math.cos(trailAngle);
        const ty = CENTER_Y + LOOP_RADIUS * Math.sin(trailAngle);
        const opacity = 1 - (i + 1) / (TRAIL_DOTS + 1);
        const radius = 8 - i * 1.2;

        return (
          <circle
            key={`trail-${i}`}
            cx={tx}
            cy={ty}
            r={Math.max(radius, 2)}
            fill={COLORS.particle}
            opacity={opacity * 0.7}
          />
        );
      })}

      <circle cx={x} cy={y} r={18} fill={COLORS.particleGlow} opacity={0.2} />
      <circle cx={x} cy={y} r={10} fill={COLORS.particle} />
      <circle cx={x} cy={y} r={6} fill="white" opacity={0.6} />
    </g>
  );
};
