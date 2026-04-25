import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  Easing,
} from "remotion";
import { Audio } from "@remotion/media";
import { RedFlagTitle } from "../RedFlagTitle";
import { ThiefScene } from "./ThiefScene";
import { BlueLight } from "./BlueLight";
import {
  COLORS,
  SCENE_START,
  ZZZ_START,
  ZZZ_END,
  FADE_OUT_START,
  FADE_OUT_END,
  THIEF_CENTER_X,
  THIEF_CENTER_Y,
} from "./constants";

const ZZZ_ITEMS = [
  { text: "Z", x: THIEF_CENTER_X + 150, y: THIEF_CENTER_Y - 60, startOffset: 0 },
  {
    text: "z",
    x: THIEF_CENTER_X + 185,
    y: THIEF_CENTER_Y - 105,
    startOffset: 8,
  },
  {
    text: "z",
    x: THIEF_CENTER_X + 210,
    y: THIEF_CENTER_Y - 140,
    startOffset: 16,
  },
];

const CrossedZzz: React.FC<{
  frame: number;
  item: (typeof ZZZ_ITEMS)[0];
}> = ({ frame, item }) => {
  const localStart = ZZZ_START + item.startOffset;
  const localEnd = ZZZ_END;

  const fadeIn = interpolate(frame, [localStart, localStart + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const strikethroughProgress = interpolate(
    frame,
    [localStart + 12, localStart + 20],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const fadeOut = interpolate(frame, [localEnd - 8, localEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = fadeIn * fadeOut;
  if (opacity <= 0) return null;

  const fontSize = item.text === "Z" ? 40 : 30;

  return (
    <g opacity={opacity}>
      <text
        x={item.x}
        y={item.y}
        fontSize={fontSize}
        fill={COLORS.zzz}
        fontFamily="system-ui, sans-serif"
        fontWeight={700}
        textAnchor="middle"
      >
        {item.text}
      </text>
      {strikethroughProgress > 0 && (
        <line
          x1={item.x - 12}
          y1={item.y - fontSize / 3}
          x2={item.x - 12 + strikethroughProgress * 24}
          y2={item.y - fontSize / 3}
          stroke={COLORS.strikethrough}
          strokeWidth={3}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

export const RedFlagSleepThief: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeOut = interpolate(
    frame,
    [FADE_OUT_START, FADE_OUT_END],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sceneOpacity = interpolate(
    frame,
    [SCENE_START, SCENE_START + 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <RedFlagTitle
        title="THE SLEEP THIEF"
        frame={frame}
        color={COLORS.blueLightBright}
        fadeOutStart={FADE_OUT_START}
        fadeOutEnd={FADE_OUT_END}
      />
      <Sequence from={SCENE_START}>
        <Audio src="https://remotion.media/whoosh.wav" volume={0.8} />
      </Sequence>

      {frame >= SCENE_START && (
        <AbsoluteFill style={{ opacity: fadeOut * sceneOpacity }}>
          <svg
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
            }}
          >
            <BlueLight frame={frame} />
            <ThiefScene frame={frame} />

            {ZZZ_ITEMS.map((item, i) => (
              <CrossedZzz key={i} frame={frame} item={item} />
            ))}
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
