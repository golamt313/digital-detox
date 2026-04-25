export const CENTER_X = 960;
export const CENTER_Y = 560;
export const LOOP_RADIUS = 260;
export const NODE_CIRCLE_RADIUS = 65;
export const CIRCUMFERENCE = 2 * Math.PI * LOOP_RADIUS;

export const COLORS = {
  pathInactive: "#334155",
  pathLit1: "#FACC15",
  pathLit2: "#FDE68A",
  particle: "#FACC15",
  particleGlow: "#FDE68A",
  stimulus: "#38BDF8",
  surge: "#FACC15",
  reward: "#4ADE80",
  craving: "#F87171",
  text: "#F8FAFC",
};

export type NodeType = "stimulus" | "surge" | "reward" | "craving";

export const NODES: {
  id: NodeType;
  label: string;
  angle: number;
  color: string;
  progress: number;
}[] = [
  {
    id: "stimulus",
    label: "STIMULUS",
    angle: -Math.PI / 2,
    color: COLORS.stimulus,
    progress: 0,
  },
  {
    id: "surge",
    label: "DOPAMINE SURGE",
    angle: 0,
    color: COLORS.surge,
    progress: 0.25,
  },
  {
    id: "reward",
    label: "REWARD",
    angle: Math.PI / 2,
    color: COLORS.reward,
    progress: 0.5,
  },
  {
    id: "craving",
    label: "CRAVING",
    angle: Math.PI,
    color: COLORS.craving,
    progress: 0.75,
  },
];

export const CYCLE_1_START = 15;
export const CYCLE_1_END = 75;
export const CYCLE_2_START = 75;
export const CYCLE_2_END = 120;
export const FADE_OUT_START = 130;
export const FADE_OUT_END = 150;

export const TRAIL_DOTS = 5;
export const TRAIL_SPACING = 0.015;
