import { interpolate, Easing } from "remotion";

type TypewriterTextProps = {
  frame: number;
  text: string;
  startFrame: number;
  charFrames: number;
  fontSize: number;
  fontWeight: number;
  color: string;
  fontFamily: string;
  showCursor: boolean;
  cursorEndFrame?: number;
  fadeInFrames?: number;
};

const Cursor: React.FC<{
  frame: number;
  blinkFrames: number;
}> = ({ frame, blinkFrames }) => {
  const opacity = interpolate(
    frame % blinkFrames,
    [0, blinkFrames / 2, blinkFrames],
    [1, 0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return <span style={{ opacity }}>&#9608;</span>;
};

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  frame,
  text,
  startFrame,
  charFrames,
  fontSize,
  fontWeight,
  color,
  fontFamily,
  showCursor,
  cursorEndFrame,
  fadeInFrames,
}) => {
  const localFrame = frame - startFrame;
  const typedChars = Math.min(
    text.length,
    Math.max(0, Math.floor(localFrame / charFrames)),
  );
  const typedText = text.slice(0, typedChars);
  const typingDone = typedChars >= text.length;
  const cursorVisible =
    showCursor &&
    !typingDone &&
    (cursorEndFrame === undefined || frame < cursorEndFrame);

  const fadeIn =
    fadeInFrames !== undefined
      ? interpolate(localFrame, [0, fadeInFrames], [0, 1], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <div
      style={{
        fontSize,
        fontWeight,
        color,
        fontFamily,
        lineHeight: 1.2,
        opacity: fadeIn,
      }}
    >
      <span>{typedText}</span>
      {cursorVisible && (
        <Cursor frame={frame} blinkFrames={16} />
      )}
    </div>
  );
};
