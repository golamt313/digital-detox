import { interpolate, Easing } from "remotion";
import {
  COLORS,
  DOOR_CLOSE_START,
  DOOR_CLOSE_END,
} from "./constants";

type ElevatorProps = {
  frame: number;
};

export const Elevator: React.FC<ElevatorProps> = ({ frame }) => {
  const cx = 960;
  const cy = 540;
  const width = 360;
  const height = 750;

  const ex = cx - width / 2;
  const ey = cy - height / 2;

  const doorProgress = interpolate(
    frame,
    [DOOR_CLOSE_START, DOOR_CLOSE_END],
    [0, 1],
    {
      easing: Easing.bezier(0.45, 0, 0.55, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const halfDoorWidth = (width - 20) / 2;

  const leftDoorX = ex + 8 - halfDoorWidth * (1 - doorProgress);
  const rightDoorX = cx + 2 + halfDoorWidth * (1 - doorProgress);

  const floorNumber = Math.floor(
    interpolate(frame, [DOOR_CLOSE_END, DOOR_CLOSE_END + 100], [12, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const doorY = ey + 70;
  const doorHeight = height - 90;

  return (
    <g>
      <defs>
        <clipPath id="door-clip">
          <rect x={ex + 8} y={doorY} width={width - 16} height={doorHeight} />
        </clipPath>
      </defs>

      <rect
        x={ex - 20}
        y={ey - 20}
        width={width + 40}
        height={height + 40}
        rx={3}
        fill={COLORS.elevatorMetal}
      />

      <rect
        x={ex}
        y={ey}
        width={width}
        height={height}
        fill={COLORS.elevatorFloor}
      />

      <rect
        x={ex + 8}
        y={ey + 8}
        width={width - 16}
        height={height - 16}
        fill="#1a1815"
      />

      <rect
        x={ex}
        y={ey}
        width={width}
        height={60}
        fill={COLORS.elevatorMetal}
      />

      <line
        x1={ex}
        y1={ey + 60}
        x2={ex + width}
        y2={ey + 60}
        stroke={COLORS.elevatorPanel}
        strokeWidth={2}
      />

      <rect
        x={cx - 30}
        y={ey + 15}
        width={60}
        height={35}
        rx={4}
        fill="#000"
        opacity={0.8}
      />
      <text
        x={cx}
        y={ey + 39}
        textAnchor="middle"
        fontSize={20}
        fill={COLORS.accent}
        fontFamily="system-ui, monospace"
        fontWeight={700}
      >
        {floorNumber}
      </text>

      <line
        x1={ex + 8}
        y1={doorY + 20}
        x2={ex + width - 8}
        y2={doorY + 20}
        stroke={COLORS.elevatorMetal}
        strokeWidth={3}
      />

      <rect
        x={ex + 8}
        y={doorY + 25}
        width={width - 16}
        height={6}
        rx={3}
        fill={COLORS.elevatorMetal}
      />

      <g clipPath="url(#door-clip)" opacity={1 - doorProgress * 0.55}>
        <rect
          x={leftDoorX}
          y={doorY}
          width={halfDoorWidth}
          height={doorHeight}
          fill={COLORS.elevatorMetal}
          stroke={COLORS.elevatorPanel}
          strokeWidth={1}
        />
        <line
          x1={leftDoorX + halfDoorWidth - 8}
          y1={doorY + 20}
          x2={leftDoorX + halfDoorWidth - 8}
          y2={doorY + doorHeight - 20}
          stroke={COLORS.elevatorPanel}
          strokeWidth={2}
          opacity={0.5}
        />

        <rect
          x={rightDoorX}
          y={doorY}
          width={halfDoorWidth}
          height={doorHeight}
          fill={COLORS.elevatorMetal}
          stroke={COLORS.elevatorPanel}
          strokeWidth={1}
        />
        <line
          x1={rightDoorX + 8}
          y1={doorY + 20}
          x2={rightDoorX + 8}
          y2={doorY + doorHeight - 20}
          stroke={COLORS.elevatorPanel}
          strokeWidth={2}
          opacity={0.5}
        />
      </g>

      <rect
        x={ex + width - 55}
        y={doorY + 30}
        width={40}
        height={260}
        rx={6}
        fill={COLORS.elevatorPanel}
        opacity={0.6}
      />

      {Array.from({ length: 9 }).map((_, i) => (
        <g key={`btn-${i}`}>
          <circle
            cx={ex + width - 35}
            cy={doorY + 50 + i * 26}
            r={8}
            fill={COLORS.elevatorMetal}
            stroke={COLORS.midtone}
            strokeWidth={1.5}
          />
          <text
            x={ex + width - 35}
            y={doorY + 54 + i * 26}
            textAnchor="middle"
            fontSize={9}
            fill={COLORS.midtone}
            fontFamily="system-ui, sans-serif"
          >
            {i + 1}
          </text>
        </g>
      ))}

      <line
        x1={ex + 8}
        y1={ey + height - 60}
        x2={ex + width - 8}
        y2={ey + height - 60}
        stroke={COLORS.elevatorMetal}
        strokeWidth={2}
      />

      <rect
        x={ex}
        y={ey + height - 15}
        width={width}
        height={15}
        fill={COLORS.elevatorMetal}
      />

      <circle
        cx={ex + 20}
        cy={ey + height - 40}
        r={6}
        fill={COLORS.elevatorMetal}
        stroke={COLORS.midtone}
        strokeWidth={1.5}
      />

      <line
        x1={ex + 14}
        y1={ey + height - 55}
        x2={ex + 14}
        y2={ey + height - 45}
        stroke={COLORS.midtone}
        strokeWidth={1}
      />
      <line
        x1={ex + 26}
        y1={ey + height - 55}
        x2={ex + 26}
        y2={ey + height - 45}
        stroke={COLORS.midtone}
        strokeWidth={1}
      />
    </g>
  );
};
