import type { CSSProperties, ReactElement, ReactNode } from 'react';

export interface GlowCursorProps {
  /** Color of the light where it is freshly drawn. */
  color?: string;
  /** Color the light cools to as it drifts. */
  secondaryColor?: string;
  /** Brightness of the light. */
  intensity?: number;
  /** Thickness of the light where it is drawn, in pixels. */
  trailWidth?: number;
  /** Seconds the light stays visible before it fades. */
  linger?: number;
  /** Strength of the soft glow around the light. */
  glow?: number;
  /** Strength of the white-hot core near the cursor. */
  hotspot?: number;
  /** How tightly the light follows the cursor, from 0 to 1. */
  followSpeed?: number;
  /** Amount of film grain in the light. */
  grain?: number;
  /** Releases a burst of light when you click. */
  clickBurst?: boolean;
  /** Resolution of the simulation. */
  quality?: 'low' | 'medium' | 'high';
  /** Use light on light backgrounds for an ink-like look. */
  theme?: 'dark' | 'light';
  /** CSS blend mode of the canvas. */
  blendMode?: string;
  /** Maximum pixel density of the canvas. */
  maxDevicePixelRatio?: number;
  /** Stops drawing new light while keeping what is already there. */
  enabled?: boolean;
  /** Reports whether WebGL initialisation succeeded; false means the host
      should keep the native cursor visible. */
  onReady?: (ok: boolean) => void;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export default function GlowCursor(props: GlowCursorProps): ReactElement | null;
