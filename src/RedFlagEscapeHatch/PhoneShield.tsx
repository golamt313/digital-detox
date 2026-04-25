import { interpolate, Easing } from "remotion";
import {
  COLORS,
  PERSON_CENTER_X,
  PERSON_CENTER_Y,
  PHONE_RISE_START,
  PHONE_RISE_END,
  SHIELD_GLOW_START,
  SHIELD_GLOW_END,
} from "./constants";

type PhoneShieldProps = {
  frame: number;
};

export const PhoneShield: React.FC<PhoneShieldProps> = ({ frame }) => {
  const phoneRise = interpolate(
    frame,
    [PHONE_RISE_START, PHONE_RISE_END],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const phoneVisible = frame >= PHONE_RISE_START;

  const startY = PERSON_CENTER_Y + 80;
  const endY = PERSON_CENTER_Y + 50;
  const phoneY = interpolate(phoneRise, [0, 1], [startY, endY]);

  const phoneRotation = interpolate(phoneRise, [0, 1], [0, 15]);

  const shieldGlow = interpolate(
    frame,
    [SHIELD_GLOW_START, SHIELD_GLOW_END],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const shieldRadius = interpolate(shieldGlow, [0, 1], [0, 200]);
  const shieldOpacity = interpolate(shieldGlow, [0, 0.3, 1], [0, 0.15, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (!phoneVisible) return null;

  const phoneX = PERSON_CENTER_X + 40;

  return (
    <g>
      {shieldGlow > 0 && (
        <>
          <circle
            cx={phoneX}
            cy={phoneY}
            r={shieldRadius}
            fill="none"
            stroke={COLORS.shieldGlow}
            strokeWidth={2}
            opacity={shieldOpacity * 0.5}
          />
          <circle
            cx={phoneX}
            cy={phoneY}
            r={shieldRadius * 0.7}
            fill="none"
            stroke={COLORS.shieldGlow}
            strokeWidth={1}
            opacity={shieldOpacity * 0.3}
          />
          <defs>
            <radialGradient id="shield-fill-grad" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={COLORS.shieldGlow}
                stopOpacity={0.08}
              />
              <stop
                offset="70%"
                stopColor={COLORS.shieldGlow}
                stopOpacity={0.03}
              />
              <stop
                offset="100%"
                stopColor={COLORS.shieldGlow}
                stopOpacity={0}
              />
            </radialGradient>
          </defs>
          <circle
            cx={phoneX}
            cy={phoneY}
            r={shieldRadius}
            fill="url(#shield-fill-grad)"
            opacity={shieldGlow}
          />
        </>
      )}

      <g
        transform={`translate(${phoneX}, ${phoneY}) rotate(${phoneRotation})`}
      >
        <rect
          x={-22}
          y={-48}
          width={44}
          height={96}
          rx={8}
          fill={COLORS.phone}
        />
        <rect
          x={-19}
          y={-42}
          width={38}
          height={80}
          rx={4}
          fill={COLORS.phoneScreen}
          opacity={0.8}
        />

        <rect
          x={-15}
          y={-35}
          width={30}
          height={4}
          rx={2}
          fill="#fff"
          opacity={0.5}
        />
        <rect
          x={-15}
          y={-25}
          width={22}
          height={4}
          rx={2}
          fill="#fff"
          opacity={0.3}
        />
        <rect
          x={-15}
          y={-15}
          width={26}
          height={4}
          rx={2}
          fill="#fff"
          opacity={0.3}
        />

        <circle cx={0} cy={44} r={4} fill={COLORS.midtone} opacity={0.5} />
      </g>
    </g>
  );
};
