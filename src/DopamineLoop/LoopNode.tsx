import { interpolate, spring } from "remotion";
import { NODE_CIRCLE_RADIUS, COLORS, type NodeType } from "./constants";

const SmartphoneIcon = () => (
  <>
    <rect
      x="-9"
      y="-16"
      width="18"
      height="32"
      rx="3"
      fill="none"
      stroke="white"
      strokeWidth="2.5"
    />
    <circle cx="0" cy="12" r="2" fill="white" />
  </>
);

const LightningIcon = () => (
  <path d="M3,-18 L-8,2 L0,2 L-3,18 L8,-2 L0,-2 Z" fill="white" />
);

const CheckmarkIcon = () => (
  <path
    d="M-14,0 L-5,12 L16,-12"
    fill="none"
    stroke="white"
    strokeWidth="3.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

const LoopArrowIcon = () => (
  <>
    <path
      d="M8,-12 A16,16 0 1 0 8,12"
      fill="none"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <polygon points="13,7 8,13 3,7" fill="white" />
  </>
);

const icons: Record<NodeType, React.FC> = {
  stimulus: SmartphoneIcon,
  surge: LightningIcon,
  reward: CheckmarkIcon,
  craving: LoopArrowIcon,
};

type LoopNodeProps = {
  x: number;
  y: number;
  color: string;
  label: string;
  iconType: NodeType;
  firstActivationFrame: number;
  secondActivationFrame: number;
  frame: number;
  fps: number;
  isTop: boolean;
};

export const LoopNode: React.FC<LoopNodeProps> = ({
  x,
  y,
  color,
  label,
  iconType,
  firstActivationFrame,
  secondActivationFrame,
  frame,
  fps,
  isTop,
}) => {
  const appearFrame = Math.max(0, frame - firstActivationFrame);
  const nodeAppear = spring({
    frame: appearFrame,
    fps,
    config: { damping: 15 },
  });

  const pulse1 = spring({
    frame: Math.max(0, frame - firstActivationFrame),
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  const pulse2 = spring({
    frame: Math.max(0, frame - secondActivationFrame),
    fps,
    config: { damping: 7, mass: 0.5 },
  });

  const labelOpacity = interpolate(
    frame,
    [firstActivationFrame, firstActivationFrame + 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const Icon = icons[iconType];

  const labelYOffset = isTop
    ? -(NODE_CIRCLE_RADIUS + 20)
    : NODE_CIRCLE_RADIUS + 25;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {frame >= firstActivationFrame && (
        <circle
          r={NODE_CIRCLE_RADIUS * (1 + pulse1 * 0.5)}
          fill="none"
          stroke={color}
          strokeWidth={2}
          opacity={interpolate(pulse1, [0, 1], [0.8, 0], {
            extrapolateRight: "clamp",
          })}
        />
      )}

      {frame >= secondActivationFrame && (
        <circle
          r={NODE_CIRCLE_RADIUS * (1 + pulse2 * 0.7)}
          fill="none"
          stroke={color}
          strokeWidth={3}
          opacity={interpolate(pulse2, [0, 1], [0.9, 0], {
            extrapolateRight: "clamp",
          })}
        />
      )}

      <circle
        r={NODE_CIRCLE_RADIUS * nodeAppear}
        fill={color}
        opacity={0.85}
      />
      <circle
        r={NODE_CIRCLE_RADIUS * nodeAppear}
        fill="none"
        stroke="white"
        strokeWidth={1.5}
        opacity={0.25 * nodeAppear}
      />

      <g transform={`scale(${nodeAppear})`}>
        <Icon />
      </g>

      <text
        y={labelYOffset}
        textAnchor="middle"
        dominantBaseline={isTop ? "auto" : "hanging"}
        fill={COLORS.text}
        fontSize={16}
        fontWeight={600}
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="0.12em"
        opacity={labelOpacity}
      >
        {label}
      </text>
    </g>
  );
};
