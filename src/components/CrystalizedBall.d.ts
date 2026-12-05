import type { CSSProperties, ReactElement } from 'react';

export interface CrystalizedBallProps {
  /** A complete starting look (color included). */
  preset?: 'plasma' | 'aurora' | 'nebula' | 'ember' | 'frost' | 'solar' | 'eclipse' | 'abyss';
  /** The one color of the ball. */
  color?: string;
  /** The background the ball sits on. */
  theme?: 'dark' | 'light';
  /** Diameter of the ball as a fraction of the smaller side of the container. */
  size?: number;
  /** Number of electric strands braided around the rim, from 1 to 8. */
  strands?: number;
  /** How far the strands bend and jitter. */
  crackle?: number;
  /** How far the glow licks outward from the rim. */
  flares?: number;
  /** Strength of the halo around the rim. */
  glow?: number;
  /** How often small arcs discharge along the inside of the rim. */
  sparks?: number;
  /** Number of dust particles in the ball, up to 40000. */
  particleCount?: number;
  /** How full the ball is. */
  fill?: number;
  /** How the dust moves. */
  motion?: 'rise' | 'fall' | 'drift' | 'orbit';
  /** Crisp square pixels or soft round dots. */
  particleShape?: 'square' | 'round';
  /** Strength of the depth cues. */
  depth?: number;
  /** How much the dust turns back and forth inside the glass. */
  sway?: number;
  /** How much the dust sparkles on and off. */
  twinkle?: number;
  /** Strength of the glow that pools under the dust. */
  haze?: number;
  /** Animation speed of the rim, flares and sparks. */
  speed?: number;
  /** Animation speed of the dust. */
  dustSpeed?: number;
  /** Lets the cursor touch the ball. */
  interactive?: boolean;
  /** How strongly the ball reacts to the cursor, from 0 to 1. */
  hoverStrength?: number;
  /** Powers up the rim and dust on mount. */
  intro?: boolean;
  /** Freezes the animation. */
  paused?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function CrystalizedBall(props: CrystalizedBallProps): ReactElement | null;
