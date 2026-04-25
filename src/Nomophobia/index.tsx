import { loadFont } from "@remotion/google-fonts/SourceCodePro";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import {
  WORD,
  WORD_CLASS,
  DEFINITION,
  COLORS,
  CHAR_FRAMES,
  WORD_START,
  NOUN_START,
  NOUN_END,
  DEFINITION_START,
  DEFINITION_END,
  FADE_OUT_START,
  FADE_OUT_END,
} from "./constants";
import { TypewriterText } from "./TypewriterText";

const { fontFamily: monoFont } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const sansFont =
  "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

export const Nomophobia: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeOut = interpolate(
    frame,
    [FADE_OUT_START, FADE_OUT_END],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const nounOpacity = interpolate(frame, [NOUN_START, NOUN_END], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const definitionOpacity = interpolate(
    frame,
    [DEFINITION_START, DEFINITION_END],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          opacity: fadeOut,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <TypewriterText
            frame={frame}
            text={WORD}
            startFrame={WORD_START}
            charFrames={CHAR_FRAMES}
            fontSize={96}
            fontWeight={700}
            color={COLORS.word}
            fontFamily={monoFont}
            showCursor={true}
          />

          <div
            style={{
              fontSize: 24,
              fontWeight: 400,
              color: COLORS.wordClass,
              fontFamily: sansFont,
              fontStyle: "italic",
              marginTop: 8,
              opacity: nounOpacity,
            }}
          >
            {WORD_CLASS}
          </div>

          <div
            style={{
              fontSize: 48,
              fontWeight: 400,
              color: COLORS.definition,
              fontFamily: sansFont,
              marginTop: 16,
              opacity: definitionOpacity,
            }}
          >
            {DEFINITION}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
