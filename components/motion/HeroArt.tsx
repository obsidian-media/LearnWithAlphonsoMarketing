"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/site/Icon";
import { FOLLOW_SPRING } from "@/lib/motion";

type Props = { roomSrc: string; llamaSrc: string; title: string; opener: string };

/**
 * The hero picture: the room, Alphonso and two speech bubbles. With a mouse, the layers drift a few pixels
 * against each other as the pointer moves, so the picture has depth. Touch screens and "reduce motion" get the
 * still picture. The layers are wrappers, so the CSS entrance animation on each bubble keeps its own transform.
 */
export function HeroArt({ roomSrc, llamaSrc, title, opener }: Props) {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const px = useSpring(useMotionValue(0), FOLLOW_SPRING);
  const py = useSpring(useMotionValue(0), FOLLOW_SPRING);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const live = fine && !reduce;

  // Depth: the room moves least, the bubbles most, and the far layer moves the other way.
  const roomX = useTransform(px, (v) => v * -6);
  const roomY = useTransform(py, (v) => v * -6);
  const llamaX = useTransform(px, (v) => v * 10);
  const llamaY = useTransform(py, (v) => v * 6);
  const b1X = useTransform(px, (v) => v * 22);
  const b1Y = useTransform(py, (v) => v * 16);
  const b2X = useTransform(px, (v) => v * 16);
  const b2Y = useTransform(py, (v) => v * 22);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!live || !box.current) return;
    const r = box.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };
  const layer = (x: typeof roomX, y: typeof roomY) => (live ? { x, y } : undefined);

  return (
    <div className="hero-art" ref={box} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div className="arch" style={layer(roomX, roomY)}>
        <Image
          className="room"
          src={roomSrc}
          alt=""
          fill
          sizes="(min-width: 900px) 500px, 92vw"
          priority
        />
      </motion.div>
      <motion.div className="layer" style={layer(llamaX, llamaY)}>
        <Image
          className="llama"
          src={llamaSrc}
          alt="Alphonso, a llama in a navy and gold robe and blue sunglasses"
          width={1024}
          height={1024}
          sizes="(min-width: 900px) 480px, 88vw"
          priority
        />
      </motion.div>
      <motion.div className="layer" style={layer(b1X, b1Y)}>
        <div className="bubble b1">
          <span className="play" aria-hidden="true">
            <Icon name="play" solid />
          </span>
          <span>
            <span className="over">{title}</span>
            <b>{opener}</b>
          </span>
        </div>
      </motion.div>
      <motion.div className="layer" style={layer(b2X, b2Y)}>
        <div className="bubble b2">
          <Icon name="mic" />
          Your turn to speak
          <span className="wave" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
