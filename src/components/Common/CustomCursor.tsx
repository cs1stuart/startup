"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const dotX = useSpring(cursorX, { damping: 30, stiffness: 400, mass: 0.2 });
  const dotY = useSpring(cursorY, { damping: 30, stiffness: 400, mass: 0.2 });
  const ringX = useSpring(cursorX, { damping: 22, stiffness: 180, mass: 0.6 });
  const ringY = useSpring(cursorY, { damping: 22, stiffness: 180, mass: 0.6 });

  useEffect(() => {
    const isTouchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches;

    if (isTouchDevice) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsHidden(false);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, select, label, [role='button'], [data-cursor='pointer'], .cursor-pointer, .thm-btn, .img-tech-hover",
      );
      setIsPointer(!!interactive);
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => setIsHidden(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="custom-cursor-ring"
        style={{
          x: ringX,
          y: ringY,
          scale: isClicking ? 0.85 : isPointer ? 1.6 : 1,
          opacity: isHidden ? 0 : 1,
        }}
      />
      <motion.div
        aria-hidden
        className="custom-cursor-dot"
        style={{
          x: dotX,
          y: dotY,
          scale: isClicking ? 0.6 : isPointer ? 0.4 : 1,
          opacity: isHidden ? 0 : 1,
        }}
      />
    </>
  );
};

export default CustomCursor;
