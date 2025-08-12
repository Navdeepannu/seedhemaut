"use client";
import { IconChevronDown } from "@tabler/icons-react";
import React from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

const springVars = {
  stiffness: 120,
  damping: 25,
};

const Landing = () => {
  const { scrollYProgress } = useScroll();

  const maskSize = useSpring(
    useTransform(scrollYProgress, [0, 1], [5000, 600]),
    springVars
  );
  const maskPosition = useTransform(scrollYProgress, [0, 1], [-800, 100]);

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);

  const outerImageOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const whileFillOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
  return (
    <div className="h-[300vh] bg-black">
      {/*  outer image */}
      <motion.div
        style={{ scale: imageScale, opacity: outerImageOpacity }}
        className="fixed inset-0 h-full w-full bg-[url('/images/background.webp')] bg-fixed bg-cover relatice"
      ></motion.div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer group">
        <IconChevronDown
          className="animate-bounce text-black/40 drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
          size={32}
        />
      </div>

      {/* mask */}
      <motion.div
        className="fixed flex m-auto inset-0 [mask-image:url('/images/icon.svg')] [mask-repeat:no-repeat]"
        style={{
          maskSize: useMotionTemplate`${maskSize}px`,
          maskPosition: useMotionTemplate`center ${maskPosition}px`,
        }}
      >
        {/* inner image */}
        <motion.div
          style={{
            scale: imageScale,
          }}
          className="fixed inset-0 h-full w-full bg-[url('/images/background.webp')] bg-fixed bg-cover"
        ></motion.div>

        <motion.div
          style={{
            opacity: whileFillOpacity,
          }}
          className="inset-0 h-full w-full bg-white fixed"
        ></motion.div>
      </motion.div>
    </div>
  );
};

export default Landing;
