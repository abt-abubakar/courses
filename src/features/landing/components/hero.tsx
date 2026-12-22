"use client";
import { useEffect } from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";

const stats = [
  { value: 14000, suffix: "+", label: "Makers" },
  { value: 140, suffix: "+", label: "Industry Mentors" },
  { value: 30, suffix: "+", label: "Skills Programs" },
];

function CountUp({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const controls = animate(count, value, { duration: 1, ease: "easeOut" });
    return () => controls.stop();
  }, [count, value]);

  return <motion.span>{rounded}</motion.span>;
}

export function Hero() {
  return (
    <section className="bg-white pb-16 pt-4 sm:pb-20">
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="relative min-h-[500px] overflow-hidden rounded-3xl bg-[#f4f4f6] sm:min-h-[560px]">
          <Image
            src="/sewing.svg"
            alt="Creative learning experience"
            fill
            priority
            className="object-cover object-right sm:object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent sm:from-white/80 sm:via-white/30" />
          <div className="relative z-10 flex min-h-[500px] max-w-xl flex-col items-start justify-center px-6 py-16 sm:min-h-[560px] sm:px-12 lg:px-16">
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#1a0b2e] sm:text-5xl lg:text-[54px]">
              Learn to make loreum ipsum lorim ipsum
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#3b3348] sm:text-base">
              Week-long maker camps where children build, paint, code and bake
              with
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                 type="button"
                 whileTap={{ scale: 0.9 }}
                 className="relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#6d00e6] px-6 py-2.5 text-xs font-semibold text-white shadow-sm before:absolute before:inset-0 before:origin-right before:scale-x-0 before:bg-[#330072] before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100 sm:text-sm"
               >
                 <span className="relative z-10">View schedule</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                className="relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#1a0b2e] shadow-sm before:absolute before:inset-0 before:origin-right before:scale-x-0 before:bg-gray-200 before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100 sm:text-sm"
              >
                 <span className="relative z-10">Private booking</span>
              </motion.button>

              
                <Info size={16} className="mt-0.5 h-4 w-4 text-black" />
            </div>
          </div>
        </div>

        <div className="relative z-20 mx-auto -mt-12 w-[92%] max-w-2xl rounded-2xl border border-purple-100/80 bg-gradient-to-b from-white to-[#f6f0ff] px-6 py-5 shadow-[0_12px_32px_rgba(26,11,46,0.06)] sm:-mt-14 sm:px-12 sm:py-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-2xl font-bold tracking-tight text-[#6d00e6] sm:text-3xl">
                  <CountUp value={stat.value} />
                  {stat.suffix}
                </span>
                <span className="mt-1 text-xs font-medium text-[#1a0b2e] sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
