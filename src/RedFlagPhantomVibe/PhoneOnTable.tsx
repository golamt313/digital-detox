import { interpolate, Easing } from "remotion";
import {
  COLORS,
  PHONE_TABLE_X,
  PHONE_TABLE_Y,
  RIGHT_REVEAL_START,
} from "./constants";

type PhoneOnTableProps = {
  frame: number;
};

export const PhoneOnTable: React.FC<PhoneOnTableProps> = ({ frame }) => {
  const phoneOpacity = interpolate(
    frame,
    [RIGHT_REVEAL_START, RIGHT_REVEAL_START + 20],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const tx = PHONE_TABLE_X;
  const ty = PHONE_TABLE_Y;

  return (
    <g opacity={phoneOpacity}>
      <rect
        x={tx - 120}
        y={ty + 10}
        width={240}
        height={18}
        rx={4}
        fill={COLORS.table}
      />

      <rect
        x={tx - 100}
        y={ty + 28}
        width={12}
        height={80}
        fill={COLORS.tableLeg}
      />
      <rect
        x={tx + 88}
        y={ty + 28}
        width={12}
        height={80}
        fill={COLORS.tableLeg}
      />

      <rect
        x={tx - 14}
        y={ty - 55}
        width={28}
        height={54}
        rx={5}
        fill={COLORS.phone}
      />
      <rect
        x={tx - 11}
        y={ty - 49}
        width={22}
        height={38}
        rx={2}
        fill="#3b82f6"
        opacity={0.8}
      />
      <rect
        x={tx - 7}
        y={ty - 45}
        width={14}
        height={3}
        rx={1.5}
        fill="#fff"
        opacity={0.5}
      />
      <rect
        x={tx - 7}
        y={ty - 39}
        width={10}
        height={3}
        rx={1.5}
        fill="#fff"
        opacity={0.3}
      />
      <rect
        x={tx - 7}
        y={ty - 33}
        width={12}
        height={3}
        rx={1.5}
        fill="#fff"
        opacity={0.3}
      />
      <circle cx={tx} cy={ty - 6} r={2.5} fill={COLORS.midtone} opacity={0.6} />

      <circle
        cx={tx}
        cy={ty - 4}
        r={2}
        fill={COLORS.midtone}
        opacity={0.4}
      />
    </g>
  );
};
