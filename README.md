# remotion-hello-world

Programmatic video compositions built with [Remotion](https://www.remotion.dev/), React, and Tailwind CSS.

## Compositions

| Composition | Description | Duration |
|---|---|---|
| **HelloWorld** | Intro title with animated logo | 5s |
| **OnlyLogo** | Standalone animated logo | 5s |
| **DopamineLoop** | Dopamine loop animation | 5s |
| **Nomophobia** | Phone addiction animation | 4s |
| **RedFlag-PhantomVibe** | Phantom vibration red flag | 5.5s |
| **RedFlag-EscapeHatch** | Escape hatch red flag | 7s |
| **RedFlag-SleepThief** | Sleep thief red flag | 7s |
| **CaptionsOverlay** | Caption overlay with Whisper transcription | ~70s |

All compositions render at **1920x1080 @ 30fps**. Red flag compositions and DopamineLoop/Nomophobia output as ProRes 4444 with alpha.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm

### Install

```bash
npm install
```

### Preview

Launch the Remotion Studio to preview and scrub through compositions:

```bash
npm run dev
```

### Render

Render a specific composition to MP4:

```bash
npx remotion render src/index.ts HelloWorld out/hello-world.mp4
```

Render with ProRes (for compositions that support alpha):

```bash
npx remotion render src/index.ts DopamineLoop out/dopamine.mov
```

### Lint & Type Check

```bash
npm run lint
```

### Upgrade Remotion

```bash
npm run upgrade
```

## Project Structure

```
src/
├── index.ts              # Entry point
├── Root.tsx              # Composition registry
├── index.css             # Global styles (Tailwind)
├── HelloWorld.tsx         # HelloWorld composition
├── HelloWorld/           # HelloWorld subcomponents (Logo, etc.)
├── RedFlagTitle.tsx       # Shared red flag title component
├── DopamineLoop/         # Dopamine loop animation
├── Nomophobia/           # Nomophobia animation
├── RedFlagPhantomVibe/   # Phantom vibe scene
├── RedFlagEscapeHatch/   # Escape hatch scene
├── RedFlagSleepThief/    # Sleep thief scene
└── CaptionsOverlay/      # Captions overlay composition
```

## License

UNLICENSED — private project.
