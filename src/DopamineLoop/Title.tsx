import { interpolate } from "remotion";
import {
  COLORS,
  CYCLE_1_START,
  FADE_OUT_START,
  FADE_OUT_END,
} from "./constants";

type TitleProps = {
  frame: number;
};

export const Title: React.FC<TitleProps> = ({ frame }) => {
  const fadeIn = interpolate(frame, [0, CYCLE_1_START], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [FADE_OUT_START, FADE_OUT_END], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = fadeIn * fadeOut;

  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
      }}
    >
      <span
        style={{
          color: COLORS.text,
          fontSize: 44,
          fontWeight: 800,
          fontFamily: "system-ui, -apple-system, sans-serif",
          letterSpacing: "0.2em",
        }}
      >
        THE DOPAMINE LOOP
      </span>
    </div>
  );
};
