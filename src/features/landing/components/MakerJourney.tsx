"use client";

import { useState } from "react";
import { motion } from "motion/react";

const stages = [
  {
    title: "Starter",
    description: "Start here. Build your foundation. No experience required.",
  },
  {
    title: "Studio",
    description: "Develop your craft with more advanced techniques and projects.",
  },
  {
    title: "Resident Club",
    description: "Keep making independently with exclusive access and community benefits.",
  },
];

export function MakerJourney() {
  const [activeStage, setActiveStage] = useState("Starter");
  const [isMoving, setIsMoving] = useState(false);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8">
        <p className="font-semibold text-violet-700">Your maker journey</p>

        <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Start with foundations. Grow into your craft.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Each stage builds on your skills. Your current stage is highlighted below.
        </p>

        <div className="relative mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          <div className="absolute left-[17%] right-[17%] top-5 hidden border-t-2 border-dashed border-gray-200 md:block" />

          {stages.map((stage) => (
            <div
              key={stage.title}
              className="relative grid grid-cols-[12px_minmax(0,1fr)] gap-x-3 before:absolute before:start-[0.3125rem] before:top-5 before:h-[calc(100%+1.5rem)] before:w-0.5 before:bg-gray-200 last:before:hidden md:flex md:w-[260px] md:grid-cols-none md:flex-col md:items-center md:gap-0 md:before:hidden xl:w-auto"
            >
              <span className="relative z-10 col-start-1 row-span-2 mt-3 h-3 w-3 md:hidden">
                {activeStage === stage.title && (
                  <motion.span
                    layoutId="active-stage-dot-mobile"
                    transition={{ type: "tween", duration: 0.4, ease: "linear" }}
                    onLayoutAnimationStart={() => setIsMoving(true)}
                    onLayoutAnimationComplete={() => setIsMoving(false)}
                    className="relative block h-3 w-3 rounded-full bg-violet-600"
                  >
                    {!isMoving && (
                      <span className="absolute -inset-1 rounded-full bg-violet-600/80 motion-safe:animate-ping motion-reduce:hidden" />
                    )}
                  </motion.span>
                )}
                {activeStage !== stage.title && (
                  <span className="relative block h-3 w-3 rounded-full bg-gray-300" />
                )}
              </span>

              <button
                type="button"
                onClick={() => setActiveStage(stage.title)}
                aria-pressed={activeStage === stage.title}
                className={`relative z-10 col-start-2 flex w-fit items-center rounded-full border px-3 py-2 text-sm font-semibold shadow-sm md:min-w-48 md:gap-3 md:px-6 md:py-3 md:text-base ${
                  activeStage === stage.title
                    ? "border-purple-200 bg-white text-violet-700 shadow-md"
                    : "border-gray-200 bg-white text-slate-900"
                }`}
              >
                <span className="relative hidden h-3 w-3 shrink-0 md:block">
                  {activeStage === stage.title && (
                    <motion.span
                      layoutId="active-stage-dot-desktop"
                      transition={{ type: "tween", duration: 0.4, ease: "linear" }}
                      onLayoutAnimationStart={() => setIsMoving(true)}
                      onLayoutAnimationComplete={() => setIsMoving(false)}
                      className="relative block h-3 w-3 rounded-full bg-violet-600"
                    >
                      {!isMoving && (
                        <span className="absolute -inset-1 rounded-full bg-violet-600/80 motion-safe:animate-ping motion-reduce:hidden" />
                      )}
                    </motion.span>
                  )}
                  {activeStage !== stage.title && (
                    <span className="relative block h-3 w-3 rounded-full bg-gray-300" />
                  )}
                </span>
                {stage.title}
              </button>

              <p className="col-start-2 mt-2 max-w-[235px] text-left text-sm text-gray-500 md:mt-4 md:text-center">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}