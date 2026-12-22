"use client";

import { useState } from "react";
import Image from "next/image";
import { Info, Dot } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    label: "Project 1",
  },
  {
    id: 2,
    label: "Project 2",
  },
  {
    id: 3,
    label: "Project 3",
  },
  {
    id: 4,
    label: "Project 4",
  },
  {
    id: 5,
    label: "Project 5",
  },
  {
    id: 6,
    label: "Project 6",
  },
  {
    id: 7,
    label: "Project 7",
  },
];

export function Projects() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  return (
    <>
    <section id="projects" className="scroll-mt-[72px] w-full bg-white py-12">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <div className="rounded-3xl bg-[#ebfce3] p-8 sm:p-12 lg:p-14">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Makers practice & project
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Loreum ipsum loreum ipsim Loreum Loreum
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-white shadow-sm">
            <Image src='/makers.svg' alt="Makers" width={800} height={600} className="aspect-[16/11] w-full"/>
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
              <Info size={16} className="mt-0.5 h-4 w-4 " />
              <span>Disclaimer stating that projects may change based on the pace</span>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="divide-y divide-slate-900/10">
              {PROJECTS.map((project, index) => {
                const isActive = index === activeProjectIndex;

                return (
                  <div key={project.id} className="py-1 first:pt-0">
                    <button
                      type="button"
                      onClick={() => setActiveProjectIndex(index)}
                      aria-pressed={isActive}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm transition ${
                        isActive
                          ? "bg-white font-bold text-[#5b00d6] shadow-sm"
                          : "font-medium text-slate-700 hover:bg-white/50"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#5b00d6]"
                        />
                      )}
                      {project.label}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>

    <section className="w-full bg-white py-12">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <div className="rounded-3xl bg-purple-100 px-5 py-10 sm:px-10 sm:py-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Makers tools & materials provided
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Loreum ipsum loreum ipsim Loreum Loreum
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
          <div className="overflow-hidden rounded-xl bg-white">
            <h3 className="bg-purple-500 px-4 py-3 text-center text-sm font-bold text-white sm:text-base">
              Tools
            </h3>
            <ul className="px-3">
              <li className="border-b border-slate-200 px-3 py-3 text-sm text-slate-700 sm:text-base">
                Studio sewing machine at every session
              </li>
              <li className="border-b border-slate-200 px-3 py-3 text-sm text-slate-700 sm:text-base">
                Fabric for all projects
              </li>
              <li className="border-b border-slate-200 px-3 py-3 text-sm text-slate-700 sm:text-base">
                Thread, pins and needles
              </li>
              <li className="px-3 py-3 text-sm text-slate-700 sm:text-base">Pattern paper</li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-xl bg-white">
            <h3 className="bg-purple-500 px-4 py-3 text-center text-sm font-bold text-white sm:text-base">
              Materials
            </h3>
            <ul className="px-3">
              <li className="border-b border-slate-200 px-3 py-3 text-sm text-slate-700 sm:text-base">
                Fabric scissors
              </li>
              <li className="border-b border-slate-200 px-3 py-3 text-sm text-slate-700 sm:text-base">
                Measuring tape
              </li>
              <li className="px-3 py-3 text-sm text-slate-700 sm:text-base">A notebook</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-6 flex max-w-7xl items-start justify-center gap-2 text-center text-xs text-slate-500 sm:text-sm">
          <Info size={16} className="mt-0.5 h-4 w-4 "  />
          <p>
            Disclaimer: Standard materials are provided. Students with specific preferences may need to bring or
            purchase their own materials.
          </p>
        </div>
      </div>
      </div>
    </section>

    <section className="w-full bg-white py-12">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="rounded-3xl bg-white p-8 sm:p-12 lg:p-14">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Making plan
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Loreum ipsum loreum ipsim Loreum Loreum
              </p>
            </div>
    
            <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              
    
              <div className="relative lg:col-span-5">
                <div className="divide-y divide-slate-900/10">
                  {PROJECTS.map((project, index) => {
                    const isActive = index === activePlanIndex;
    
                    return (
                      <div key={project.id} className="py-1 first:pt-0">
                        <button
                          type="button"
                          onClick={() => setActivePlanIndex(index)}
                          aria-pressed={isActive}
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm transition ${
                            isActive
                              ? "bg-purple-100 font-bold text-[#5b00d6] shadow-sm"
                              : "font-medium text-slate-700 hover:bg-white/50"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#5b00d6]"
                            />
                          )}
                          {project.label}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
    
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-white ">
                  <h3 className="text-lg font-bold text-slate-900 p-6">What it is</h3>
                  <p className="text-slate-900 px-6 py-0">Loreum Ipsum Loreum Ipsum Loreum IpsumLoreum
                    IpsumLoreum IpsumLoreum Ipsum
                  </p>
    
                  <div className="bg-purple-100 w-full  px-6  mt-4 rounded-lg ">
                    <h1 className="text-lg font-bold text-slate-900 mt-4">Piece/outcome</h1>
                    <ul className="divide-y">
                      <li className="flex items-start gap-1 py-1">
                        <Dot size={16} className="mt-0.5 text-black"/>
                        <span className="text-sm text-slate-800 sm:text-base">
                          Loreum Ipsum Loreum Ipsum
                        </span>
                      </li>
    
                      <li className="flex items-start gap-1 py-1">
                        <Dot size={16} className="mt-0.5 text-black"/>
                        <span className="text-sm text-slate-800 sm:text-base">
                          Loreum Ipsum Loreum Ipsum
                        </span>
                      </li>
    
                      <li className="flex items-start gap-1 py-1">
                        <Dot size={16} className="mt-0.5 text-black" />
                        <span className="text-sm text-slate-800 sm:text-base">
                          Loreum Ipsum Loreum Ipsum
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
                  <Info size={16} className="mt-0.5 h-4 w-4 "  />
                  <span>Disclaimer stating that projects may change based on the pace</span>
                </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>

    </>
  );
}
