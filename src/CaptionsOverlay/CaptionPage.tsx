import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import type { TikTokPage } from "@remotion/captions";

const HIGHLIGHT_COLOR = "#b38a4d";
const INACTIVE_COLOR = "white";

const cleanText = (text: string): string => {
  return text.replace(/[,.\u3002?]/g, "").toUpperCase();
};

export const CaptionPage: React.FC<{
  page: TikTokPage;
  endMs: number;
}> = ({ page, endMs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentTimeMs = (frame / fps) * 1000;

  if (currentTimeMs < page.startMs || currentTimeMs >= endMs) {
    return null;
  }

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ fontSize: 80, fontWeight: "bold", whiteSpace: "pre" }}>
        {page.tokens.map((token) => {
          const isActive =
            token.fromMs <= currentTimeMs && token.toMs > currentTimeMs;

          return (
            <span
              key={token.fromMs}
              style={{ color: isActive ? HIGHLIGHT_COLOR : INACTIVE_COLOR }}
            >
              {cleanText(token.text)}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
