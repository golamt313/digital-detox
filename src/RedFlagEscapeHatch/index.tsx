import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { RedFlagTitle } from "../RedFlagTitle";
import { Elevator } from "./Elevator";
import { PersonInElevator } from "./PersonInElevator";
import { PhoneShield } from "./PhoneShield";
import {
  COLORS,
  SCENE_START,
  FADE_OUT_START,
  FADE_OUT_END,
} from "./constants";

export const RedFlagEscapeHatch: React.FC = () => {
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
        title="THE ESCAPE HATCH"
        frame={frame}
        color={COLORS.accent}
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
            <Elevator frame={frame} />
            <PersonInElevator frame={frame} />
            <PhoneShield frame={frame} />
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
