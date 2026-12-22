"use client";

import { useState } from "react";

const tabs = ["Objective", "Techniques", "Projects", "Schedule", "FAQs"];

export function NavbarSec() {
  const [activeTab, setActiveTab] = useState("Objective");

  return (
    <nav
      aria-label="Page sections"
      className="sticky top-0 z-[60] h-[72px] w-full bg-white"
    >
      <div className="mx-auto h-full w-full max-w-7xl px-5 sm:px-8">
        <div className="flex h-full items-center gap-7 overflow-x-auto sm:justify-center sm:gap-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                document
                  .getElementById(tab.toLowerCase())
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
                setActiveTab(tab);
              }}
              className={`shrink-0 border-b-2 pb-2 ${
                activeTab === tab
                  ? "border-purple-400 font-semibold text-violet-700"
                  : "border-transparent text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}