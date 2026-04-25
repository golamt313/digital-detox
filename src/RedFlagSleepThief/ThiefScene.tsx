import { interpolate, Easing } from "remotion";
import {
  COLORS,
  THIEF_CENTER_X,
  THIEF_CENTER_Y,
  THIEF_WALK_IN_START,
  THIEF_WALK_IN_END,
  CLOCK_CENTER_X,
  CLOCK_CENTER_Y,
  CLOCK_SPIN_START,
  CLOCK_SPIN_END,
} from "./constants";

type ThiefSceneProps = {
  frame: number;
};

export const ThiefScene: React.FC<ThiefSceneProps> = ({ frame }) => {
  const cx = THIEF_CENTER_X;
  const cy = THIEF_CENTER_Y;

  const walkIn = interpolate(
    frame,
    [THIEF_WALK_IN_START, THIEF_WALK_IN_END],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const walkX = interpolate(walkIn, [0, 1], [cx + 250, cx]);
  const walkOpacity = interpolate(walkIn, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clockSpin = interpolate(
    frame,
    [CLOCK_SPIN_START, CLOCK_SPIN_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const tipToeOffset = Math.sin(frame * 0.08) * 3;

  const minuteRotation = clockSpin * 360 * 4;
  const hourRotation = -90 + clockSpin * 120;

  const clockCx = CLOCK_CENTER_X;
  const clockCy = CLOCK_CENTER_Y;
  const clockR = 55;

  return (
    <g opacity={walkOpacity}>
      <ellipse
        cx={walkX}
        cy={cy + 370}
        rx={55}
        ry={8}
        fill="#000"
        opacity={0.15}
      />

      <g transform={`translate(${walkX}, ${cy + tipToeOffset})`}>
        <rect
          x={-40}
          y={180}
          width={80}
          height={200}
          rx={6}
          fill={COLORS.pants}
        />
        <rect
          x={-30}
          y={180}
          width={28}
          height={200}
          rx={6}
          fill={COLORS.pants}
        />
        <rect
          x={2}
          y={180}
          width={28}
          height={200}
          rx={6}
          fill={COLORS.pants}
        />

        <rect
          x={-36}
          y={376}
          width={36}
          height={18}
          rx={5}
          fill={COLORS.shoes}
        />
        <rect
          x={0}
          y={376}
          width={36}
          height={18}
          rx={5}
          fill={COLORS.shoes}
        />

        <rect
          x={-40}
          y={30}
          width={80}
          height={150}
          rx={8}
          fill={COLORS.stripeShirt1}
        />

        {Array.from({ length: 6 }).map((_, i) => (
          <rect
            key={`stripe-${i}`}
            x={-38}
            y={38 + i * 22}
            width={76}
            height={9}
            rx={2}
            fill={COLORS.stripeShirt2}
          />
        ))}

        <rect
          x={-60}
          y={34}
          width={22}
          height={110}
          rx={10}
          fill={COLORS.stripeShirt1}
        />
        <rect
          x={38}
          y={34}
          width={22}
          height={110}
          rx={10}
          fill={COLORS.stripeShirt1}
        />

        <g transform="translate(0, -10)">
          <ellipse
            cx={0}
            cy={0}
            rx={44}
            ry={52}
            fill={COLORS.skin}
          />

          <ellipse
            cx={0}
            cy={-44}
            rx={46}
            ry={24}
            fill={COLORS.mask}
          />

          <path
            d="M -44 -20 Q 0 -8 44 -20 L 44 -44 Q 0 -32 -44 -44 Z"
            fill={COLORS.mask}
          />

          <ellipse
            cx={-14}
            cy={-12}
            rx={7}
            ry={8}
            fill="#fff"
          />
          <ellipse
            cx={14}
            cy={-12}
            rx={7}
            ry={8}
            fill="#fff"
          />

          <ellipse
            cx={-14}
            cy={-10}
            rx={3}
            ry={3.5}
            fill={COLORS.mask}
          />
          <ellipse
            cx={14}
            cy={-10}
            rx={3}
            ry={3.5}
            fill={COLORS.mask}
          />

          <path
            d="M -6 18 Q 0 22 6 18"
            fill="none"
            stroke={COLORS.mask}
            strokeWidth={2}
            strokeLinecap="round"
          />

          <ellipse
            cx={0}
            cy={-58}
            rx={18}
            ry={10}
            fill={COLORS.mask}
          />
          <rect
            x={-14}
            y={-72}
            width={28}
            height={20}
            rx={5}
            fill={COLORS.mask}
          />
        </g>
      </g>

      <g transform={`translate(${walkX + 60}, ${cy + 80}) rotate(15)`}>
        <rect
          x={-20}
          y={-42}
          width={40}
          height={78}
          rx={7}
          fill={COLORS.phone}
        />
        <rect
          x={-16}
          y={-34}
          width={32}
          height={60}
          rx={3}
          fill={COLORS.phoneScreen}
          opacity={0.8}
        />
        <rect
          x={-10}
          y={-28}
          width={20}
          height={4}
          rx={2}
          fill="#fff"
          opacity={0.5}
        />
        <rect
          x={-10}
          y={-20}
          width={14}
          height={4}
          rx={2}
          fill="#fff"
          opacity={0.3}
        />
        <rect
          x={-10}
          y={-12}
          width={16}
          height={4}
          rx={2}
          fill="#fff"
          opacity={0.3}
        />
        <circle cx={0} cy={30} r={3.5} fill="#78716c" opacity={0.6} />
      </g>

      <g transform={`translate(${clockCx}, ${clockCy})`}>
        <circle
          cx={0}
          cy={0}
          r={clockR}
          fill={COLORS.clockFace}
          stroke={COLORS.clock}
          strokeWidth={3}
        />

        {Array.from({ length: 12 }).map((_, i) => {
          const num = i + 1;
          const angle = ((num / 12) * 360 - 90) * (Math.PI / 180);
          const textR = clockR - 14;
          const x = textR * Math.cos(angle);
          const y = textR * Math.sin(angle);

          return (
            <text
              key={`clock-num-${i}`}
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontSize={16}
              fill={COLORS.clockNumbers}
              fontFamily="system-ui, sans-serif"
              fontWeight={600}
            >
              {num}
            </text>
          );
        })}

        <line
          x1={0}
          y1={0}
          x2={(clockR - 24) * Math.cos((hourRotation * Math.PI) / 180)}
          y2={(clockR - 24) * Math.sin((hourRotation * Math.PI) / 180)}
          stroke={COLORS.clock}
          strokeWidth={4}
          strokeLinecap="round"
        />

        <line
          x1={0}
          y1={0}
          x2={(clockR - 14) * Math.cos(((minuteRotation - 90) * Math.PI) / 180)}
          y2={(clockR - 14) * Math.sin(((minuteRotation - 90) * Math.PI) / 180)}
          stroke={COLORS.clock}
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        <circle cx={0} cy={0} r={4} fill={COLORS.clock} />

        <text
          x={0}
          y={clockR + 22}
          textAnchor="middle"
          fontSize={16}
          fill={COLORS.clockNumbers}
          fontFamily="system-ui, monospace"
          fontWeight={600}
          opacity={0.8}
        >
            {frame < CLOCK_SPIN_START
            ? "11:00"
            : `${11 + Math.floor(clockSpin * 4)}:${String(Math.floor(((clockSpin * 4) % 1) * 60)).padStart(2, "0")}`}
        </text>
      </g>
    </g>
  );
};
