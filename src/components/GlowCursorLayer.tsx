import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import GlowCursor from './GlowCursor';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Full-viewport GlowCursor layer. Only active for fine pointers and when the
 * visitor has not asked for reduced motion. The native cursor is hidden only
 * after the glow reports that WebGL initialised — without that signal a
 * machine with no WebGL2 would be left with no visible pointer at all.
 */
export default function GlowCursorLayer() {
  const finePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = usePrefersReducedMotion();
  const active = finePointer && !reducedMotion;
  const [glowReady, setGlowReady] = useState(false);

  useEffect(() => {
    if (!active) {
      setGlowReady(false);
      return;
    }
    if (!glowReady) return;
    const root = document.documentElement;
    root.classList.add('glow-cursor-on');
    return () => root.classList.remove('glow-cursor-on');
  }, [active, glowReady]);

  if (!active) return null;

  /* Portaled to <body> so the layer sits above body-level overlays like the
     project modal, instead of being trapped inside #root's stacking context. */
  return createPortal(
    <GlowCursor
      className="glow-cursor--page"
      color="#05ff3b"
      intensity={1.15}
      trailWidth={3}
      linger={1.6}
      glow={1.2}
      hotspot={0.8}
      followSpeed={0.6}
      clickBurst
      theme="dark"
      onReady={setGlowReady}
    />,
    document.body
  );
}
