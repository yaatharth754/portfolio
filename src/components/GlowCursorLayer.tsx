import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import GlowCursor from './GlowCursor';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Full-viewport GlowCursor layer. Only active for fine pointers and when the
 * visitor has not asked for reduced motion; the native cursor is hidden so the
 * glow becomes the pointer.
 */
export default function GlowCursorLayer() {
  const finePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = usePrefersReducedMotion();
  const active = finePointer && !reducedMotion;

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.classList.add('glow-cursor-on');
    return () => root.classList.remove('glow-cursor-on');
  }, [active]);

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
    />,
    document.body
  );
}
