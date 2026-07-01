'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 18, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 18, mass: 0.4 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(
        !!(
          target.closest('a') ||
          target.closest('button') ||
          target.closest('[role="button"]')
        ),
      );
    };

    const hide = () => setVisible(false);
    const show = () => setVisible(true);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousemove', checkHover);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', checkHover);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
    };
  }, [mouseX, mouseY, visible]);

  return (
    <>
      {/* Small dot — snaps directly to cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-9999 rounded-full bg-violet-400"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 10 : 6,
          height: hovering ? 10 : 6,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Ring — follows with spring lag */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-9998 rounded-full border"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 52 : 36,
          height: hovering ? 52 : 36,
          opacity: visible ? 0.75 : 0,
          borderColor: hovering
            ? 'rgba(124,58,237,0.9)'
            : 'rgba(167,139,250,0.45)',
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
