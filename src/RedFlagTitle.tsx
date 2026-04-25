import { interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/SourceCodePro";
import { TypewriterText } from "./Nomophobia/TypewriterText";

const { fontFamily: monoFont } = loadFont("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

type RedFlagTitleProps = {
  title: string;
  frame: number;
  color: string;
  fadeOutStart?: number;
  fadeOutEnd?: number;
};

export const RedFlagTitle: React.FC<RedFlagTitleProps> = ({
  title,
  frame,
  color,
  fadeOutStart,
  fadeOutEnd,
}) => {
  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut =
    fadeOutStart !== undefined && fadeOutEnd !== undefined
      ? interpolate(frame, [fadeOutStart, fadeOutEnd], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = fadeIn * fadeOut;

  const typingEndFrame = Math.ceil(title.length * 2) + 5;
  const underlineProgress = interpolate(
    frame,
    [typingEndFrame, typingEndFrame + 15],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const underlineWidth = interpolate(underlineProgress, [0, 1], [0, 600]);

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        zIndex: 10,
      }}
    >
      <TypewriterText
        frame={frame}
        text={`🚩 ${title}`}
        startFrame={5}
        charFrames={2}
        fontSize={72}
        fontWeight={700}
        color="#f8fafc"
        fontFamily={monoFont}
        showCursor={true}
      />
      <div
        style={{
          height: 4,
          backgroundColor: color,
          width: underlineWidth,
          marginTop: 12,
          borderRadius: 2,
        }}
      />
    </div>
  );
};
