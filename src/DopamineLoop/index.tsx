import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { uiSwitch } from "@remotion/sfx";
import { LoopPath } from "./LoopPath";
import { LoopNode } from "./LoopNode";
import { Particle } from "./Particle";
import { Title } from "./Title";
import {
  CENTER_X,
  CENTER_Y,
  LOOP_RADIUS,
  NODES,
  COLORS,
  CYCLE_1_START,
  CYCLE_1_END,
  CYCLE_2_START,
  CYCLE_2_END,
  FADE_OUT_START,
  FADE_OUT_END,
} from "./constants";

const DING_URL = uiSwitch;

export const DopamineLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cycle1Progress = interpolate(
    frame,
    [CYCLE_1_START, CYCLE_1_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cycle2Progress = interpolate(
    frame,
    [CYCLE_2_START, CYCLE_2_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const inCycle1 = frame >= CYCLE_1_START && frame < CYCLE_1_END;
  const inCycle2 = frame >= CYCLE_2_START && frame <= CYCLE_2_END;
  const afterCycles = frame > CYCLE_2_END;

  const currentProgress = afterCycles
    ? 1
    : inCycle2
      ? cycle2Progress
      : inCycle1
        ? cycle1Progress
        : 0;

  const particleVisible = inCycle1 || inCycle2;

  const fadeOut = interpolate(
    frame,
    [FADE_OUT_START, FADE_OUT_END],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
        }}
      >
        <g opacity={fadeOut}>
          <LoopPath frame={frame} />

          {NODES.map((node, index) => {
            const nodeX = CENTER_X + LOOP_RADIUS * Math.cos(node.angle);
            const nodeY = CENTER_Y + LOOP_RADIUS * Math.sin(node.angle);

            const firstActivationFrame =
              CYCLE_1_START + node.progress * (CYCLE_1_END - CYCLE_1_START);
            const secondActivationFrame =
              CYCLE_2_START + node.progress * (CYCLE_2_END - CYCLE_2_START);

            return (
              <LoopNode
                key={node.id}
                x={nodeX}
                y={nodeY}
                color={node.color}
                label={node.label}
                iconType={node.id}
                firstActivationFrame={firstActivationFrame}
                secondActivationFrame={secondActivationFrame}
                frame={frame}
                fps={fps}
                isTop={index === 0}
              />
            );
          })}

          <Particle progress={currentProgress} visible={particleVisible} />

          {afterCycles && (
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={interpolate(
                frame,
                [CYCLE_2_END, CYCLE_2_END + 30],
                [0, 500],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )}
              fill="none"
              stroke={COLORS.particle}
              strokeWidth={3}
              opacity={interpolate(
                frame,
                [CYCLE_2_END, CYCLE_2_END + 30],
                [0.5, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )}
            />
          )}
        </g>
      </svg>

      <Title frame={frame} />

      {NODES.map((node) => {
        const cycle1Frame = Math.round(
          CYCLE_1_START + node.progress * (CYCLE_1_END - CYCLE_1_START),
        );
        const cycle2Frame = Math.round(
          CYCLE_2_START + node.progress * (CYCLE_2_END - CYCLE_2_START),
        );

        return (
          <div key={node.id}>
            <Sequence from={cycle1Frame}>
              <Audio src={DING_URL} volume={0.7} />
            </Sequence>
            <Sequence from={cycle2Frame}>
              <Audio src={DING_URL} volume={1.0} />
            </Sequence>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
