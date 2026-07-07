import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  // Use MotionValues with springs for custom elastic tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const dotSpringConfig = { damping: 40, stiffness: 450 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  useEffect(() => {
    // Hide custom cursor on mobile/touch screens
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setHidden(false);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16); // Center the 32px ring
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.closest('button') ||
          target.closest('a') ||
          target.closest('.interactive-card') ||
          target.classList.contains('cursor-pointer'))
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (hidden) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: hovered ? 1.5 : 1,
          borderColor: hovered ? 'rgba(59, 130, 246, 0.9)' : 'rgba(59, 130, 246, 0.4)',
          backgroundColor: hovered ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0)',
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 pointer-events-none z-[9999] transition-all mix-blend-screen hidden md:block shadow-[0_0_15px_rgba(59,130,246,0.2)]"
      />

      {/* Inner Dot */}
      <motion.div
        style={{
          // Sync position but slightly offset for lagging spring feel
          x: dotX,
          y: dotY,
          // Align dot perfectly inside
          translateX: 12,
          translateY: 12,
        }}
        animate={{
          scale: hovered ? 0.5 : 1,
        }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400 pointer-events-none z-[9999] hidden md:block shadow-[0_0_10px_#3b82f6]"
      />
    </>
  );
}
