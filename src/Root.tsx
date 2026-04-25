import "./index.css";
import { Composition, Folder, staticFile } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { DopamineLoop } from "./DopamineLoop";
import { Nomophobia } from "./Nomophobia";
import { RedFlagPhantomVibe } from "./RedFlagPhantomVibe";
import { RedFlagEscapeHatch } from "./RedFlagEscapeHatch";
import { RedFlagSleepThief } from "./RedFlagSleepThief";
import { CaptionsOverlay } from "./CaptionsOverlay";

const proresMetadata = async () => ({
  defaultCodec: "prores" as const,
  defaultVideoImageFormat: "png" as const,
  defaultPixelFormat: "yuva444p10le" as const,
  defaultProResProfile: "4444" as const,
});

const captionsOverlayMetadata: CalculateMetadataFunction<Record<string, unknown>> =
  async () => {
    let durationInFrames = 2100;

    try {
      const response = await fetch(staticFile("captions.json"));
      const captions = (await response.json()) as Array<{ endMs: number }>;
      const maxEndMs = Math.max(...captions.map((c) => c.endMs));
      durationInFrames = Math.ceil((maxEndMs / 1000) * 30) + 30;
    } catch {
      // Fallback to 70 seconds
    }

    return {
      durationInFrames,
      defaultCodec: "prores" as const,
      defaultVideoImageFormat: "png" as const,
      defaultPixelFormat: "yuva444p10le" as const,
      defaultProResProfile: "4444" as const,
    };
  };

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />

      <Composition
        id="DopamineLoop"
        component={DopamineLoop}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={proresMetadata}
      />

      <Composition
        id="Nomophobia"
        component={Nomophobia}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={proresMetadata}
      />

      <Folder name="RedFlags">
        <Composition
          id="RedFlag-PhantomVibe"
          component={RedFlagPhantomVibe}
          durationInFrames={165}
          fps={30}
          width={1920}
          height={1080}
          calculateMetadata={proresMetadata}
        />
        <Composition
          id="RedFlag-EscapeHatch"
          component={RedFlagEscapeHatch}
          durationInFrames={210}
          fps={30}
          width={1920}
          height={1080}
          calculateMetadata={proresMetadata}
        />
        <Composition
          id="RedFlag-SleepThief"
          component={RedFlagSleepThief}
          durationInFrames={210}
          fps={30}
          width={1920}
          height={1080}
          calculateMetadata={proresMetadata}
        />
      </Folder>

      <Composition
        id="CaptionsOverlay"
        component={CaptionsOverlay}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={captionsOverlayMetadata}
      />
    </>
  );
};
