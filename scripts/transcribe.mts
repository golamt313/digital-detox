import path from "path";
import { execSync } from "child_process";
import {
  downloadWhisperModel,
  installWhisperCpp,
  transcribe,
  toCaptions,
} from "@remotion/install-whisper-cpp";
import fs from "fs";

const AUDIO_FILE = "Script 6 Audio.mp3";
const WHISPER_DIR = path.join(process.cwd(), "whisper.cpp");
const WHISPER_VERSION = "1.5.5";
const MODEL = "large-v3";

const publicDir = path.join(process.cwd(), "public");
const inputMp3 = path.join(publicDir, AUDIO_FILE);
const outputWav = path.join(publicDir, "script6audio-16k.wav");
const captionsOutput = path.join(publicDir, "captions.json");

async function main() {
  if (!fs.existsSync(inputMp3)) {
    console.error(`Audio file not found: ${inputMp3}`);
    process.exit(1);
  }

  console.log("Converting audio to 16kHz WAV...");
  execSync(`ffmpeg -y -i "${inputMp3}" -ar 16000 "${outputWav}"`, {
    stdio: "inherit",
  });

  console.log("Installing Whisper.cpp...");
  await installWhisperCpp({
    to: WHISPER_DIR,
    version: WHISPER_VERSION,
  });

  console.log(`Downloading model '${MODEL}'...`);
  await downloadWhisperModel({
    model: MODEL,
    folder: WHISPER_DIR,
  });

  console.log("Transcribing audio (this may take a few minutes)...");
  const whisperCppOutput = await transcribe({
    model: MODEL,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: WHISPER_VERSION,
    inputPath: outputWav,
    tokenLevelTimestamps: true,
  });

  const { captions } = toCaptions({
    whisperCppOutput,
  });

  fs.writeFileSync(captionsOutput, JSON.stringify(captions, null, 2));
  console.log(`Captions saved to ${captionsOutput}`);
  console.log(`Total captions: ${captions.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
