# Three Red Flag Animations — Design Document

## Overview

Three separate Remotion compositions illustrating the "red flags" of phone addiction from the Cambridge Psychiatry script. Each is a story-driven, detailed SVG animation with a shared intro title card.

## Architecture

### File Structure

```
src/
  RedFlagTitle.tsx              — Shared intro title card (TypewriterText + flag)
  RedFlagPhantomVibe/
    index.tsx                    — Main composition
    constants.ts                — Colors, timing, dimensions
    PersonFigure.tsx             — SVG person (waist-up) with pocket
    PhoneOnTable.tsx             — SVG phone on table
    VibrationLines.tsx           — Animated vibration arcs
  RedFlagEscapeHatch/
    index.tsx                    — Main composition
    constants.ts                — Colors, timing, dimensions
    Elevator.tsx                 — SVG elevator interior + doors
    PersonInElevator.tsx         — SVG person in elevator
    PhoneShield.tsx              — Phone rising as shield with glow
  RedFlagSleepThief/
    index.tsx                    — Main composition
    constants.ts                — Colors, timing, dimensions
    BedScene.tsx                 — SVG bed + person lying down
    ClockFace.tsx                — SVG analog clock with spinning hands
    BlueLight.tsx                — Blue light radial glow from phone
    ScrollFeed.tsx               — Scrolling content feed on phone screen
```

### Root.tsx additions

Three new `<Composition>` entries inside a `<Folder name="RedFlags">`.

All three use ProRes transparency metadata (matching existing pattern).

## Shared Component: RedFlagTitle

- **Props**: `title: string`, `frame: number`, `durationInFrames: number`, `color: string`
- **Behavior**: TypewriterText types "🚩 " + title text using `@remotion/google-fonts/SourceCodePro` bold
- After typing completes, a colored underline animates in
- Fades out in last 15 frames of the title card duration
- Reuses existing `TypewriterText` from `src/Nomophobia/TypewriterText.tsx`

## Animation 1: The Phantom Vibe (165 frames / 5.5s)

### Palette
- Background: `#0f172a` (slate-900)
- Accents: `#3b82f6` (blue-500)
- Midtones: `#94a3b8` (slate-400)
- Phantom glow: `#ef4444` (red-500)

### Timeline
| Frames | Beat | Description |
|--------|------|-------------|
| 0-45 | Title card | TypewriterText: "🚩 THE PHANTOM VIBE", fade out at end |
| 45-90 | Left reveal | Person (waist-up SVG) looks down at pocket. Vibration lines (concentric arcs) pulse outward from pocket. Person's head tilts, puzzled expression. |
| 90-130 | Right reveal | Wipe/pan reveals right side: phone sitting alone on a table, screen dark. The contrast: felt vibration vs. still phone. |
| 130-165 | Combined + exit | Both sides visible. Red glow pulses on pocket. Scene fades out. |

### Key Animations
- **VibrationLines**: Concentric SVG arcs, radius + opacity animated via `interpolate`. 3-4 arcs staggered by ~5 frames each.
- **Person head tilt**: `rotate` on head SVG group, ~5 deg tilt, `Easing.bezier(0.16, 1, 0.3, 1)`
- **Split reveal**: Left half clips at 45-90f, right half clips at 90f+. Use `clipPath` or `transform` with `interpolate`.
- **Phantom red glow**: `<radialGradient>` with animated `r` + opacity, pulsing on pocket area.

## Animation 2: The Escape Hatch (210 frames / 7s)

### Palette
- Background: `#1c1917` (stone-900)
- Accents: `#f59e0b` (amber-500)
- Midtones: `#78716c` (stone-500)
- Elevator metal: `#44403c` (stone-700)
- Shield glow: `#fbbf24` (amber-400)

### Timeline
| Frames | Beat | Description |
|--------|------|-------------|
| 0-45 | Title card | TypewriterText: "🚩 THE ESCAPE HATCH", fade out at end |
| 45-100 | Elevator intro | Elevator doors close (two rectangles slide together). One person inside, hunched, eyes darting awkwardly. Floor indicator visible. |
| 100-150 | Phone rises | Phone slides up from person's side to face level, rotating from vertical to face-parallel. Shield glow expands from phone. Person's posture relaxes. |
| 150-185 | Safe zone | Phone fully up, warm amber glow surrounds person. Cold elevator walls contrast with warm phone glow. Person's eyes calm. |
| 185-210 | Exit | Scene fades out. |

### Key Animations
- **Elevator doors**: Two `<rect>` elements, `translateX` animated via `interpolate` from wide to 0 (closing).
- **Phone rising**: `translateY` from waist to face level, `Easing.bezier(0.16, 1, 0.3, 1)`. Slight `rotateZ` as it tilts toward face.
- **Shield glow**: SVG `<circle>` with `<radialGradient>`, `r` animated from 0 to 200px when phone reaches face level.
- **Person's eyes**: Two small `<ellipse>` elements, `translateX` shifts for darting, then relax to center.
- **Posture**: Shoulders drop slightly (subtle `translateY` on shoulder group) when phone arrives.

## Animation 3: The Sleep Thief (210 frames / 7s)

### Palette
- Background: `#020617` (blue-950, near-black)
- Blue light: `#1e40af` (blue-800) to `#60a5fa` (blue-400)
- Room darkness: `#1e1b4b` (indigo-950)
- Clock: `#e2e8f0` (slate-200)
- Feed items: `#334155` (slate-700) rectangles with subtle color accents

### Timeline
| Frames | Beat | Description |
|--------|------|-------------|
| 0-45 | Title card | TypewriterText: "🚩 THE SLEEP THIEF", fade out at end |
| 45-90 | Bedroom scene | Dark room, person lying in bed (side view). Phone appears in hand, blue light illuminates face. |
| 90-150 | Time-lapse | Clock hands spin rapidly (~11pm to 3am). Phone screen shows scrolling feed. Person's eyes widen (not sleepy). |
| 150-185 | Intensifying | Blue light expands further into room. Eyes wide open. Small "Zzz" appear briefly then get crossed out. |
| 185-210 | Exit | Scene fades out on blue-lit room. |

### Key Animations
- **Clock hands**: Two `<line>` elements with `rotate` transform. Minute hand makes 8+ rotations, hour hand moves ~120deg (4 hours). `interpolate` over frames 90-150.
- **Blue light glow**: SVG `<radialGradient>` centered on phone, `r` grows from 80px to 400px via `interpolate`. Opacity increases subtly.
- **Scrolling feed**: 3-4 colored `<rect>` elements, `translateY` animating upward continuously (looping pattern using modulo).
- **Eyes widening**: SVG eye paths transition from half-closed arcs to full circles. `interpolate` on the arc control points or scale.
- **Crossed-out Zzz**: `<text>` elements that fade in with "Zzz", then a `<line>` strikethrough animates across them. Staggered at 3 different times.

## Technical Guidelines

- All animations driven by `useCurrentFrame()` + `interpolate()` — NO CSS transitions/animations
- Use `Easing.bezier()` for all eased motion, prefer the "crisp UI entrance" curve `Easing.bezier(0.16, 1, 0.3, 1)` for entrances
- All timing in frames, calculated as `seconds * fps`
- Font: `@remotion/google-fonts/SourceCodePro` for titles, `system-ui` for any body text
- TailwindCSS available but no `transition-*` or `animate-*` classes
- SVG viewBox: `0 0 1920 1080` for full-scene SVGs
- ProRes transparency rendering on all three compositions
