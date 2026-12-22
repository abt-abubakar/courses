import { Users, Calendar, MapPin, Wallet, Spool, Waves, Scissors, Shirt } from "lucide-react";

export function Objective() {
  return (
    <>
    <section id="objective" className="scroll-mt-[72px] bg-[#f7f2fc] py-8">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <h2 className="text-center text-2xl font-bold text-[#1a0b2e]">
          Program Overview
        </h2>

        <div className="mt-6 grid w-full grid-cols-2 gap-5 rounded-xl bg-white p-5 sm:grid-cols-4">
        <div className="flex items-center gap-3">
          <Users className="text-violet-600" />
          <div>
            <p className="text-xs text-gray-500">Age</p>
            <p className="text-sm font-bold text-black">8-14 yrs</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar className="text-violet-600" />
          <div>
            <p className="text-xs text-gray-500">Duration</p>
            <p className="text-sm font-bold text-black">4-8 weeks</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="text-violet-600" />
          <div>
            <p className="text-xs text-gray-500">Location</p>
            <p className="text-sm font-bold text-black">Lusail Marina Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Wallet className="text-violet-600" />
          <div>
            <p className="text-xs text-gray-500">Course fee</p>
            <p className="text-sm font-bold text-black">QAR 2,200</p>
          </div>
        </div>
        </div>

        <div className="mt-3 flex w-full flex-col gap-2 text-xs text-gray-600 sm:flex-row sm:justify-between">
          <p>Next batch starts Sat, 18 Oct - 4 seats left</p>
          <p>Morning &amp; evening batches available</p>
        </div>
      </div>
    </section>

    <section className="w-full bg-white py-12">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
    
      <div className="rounded-3xl bg-[#ebe3fb] p-8 sm:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          
          <div>
            <h2 className="text-3xl font-bold text-[#5b00d6]">
              Course objective
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-700 sm:text-base">
              Learn to use a sewing machine safely and with confidence. Your
              Mentor guides you step by step, from threading the machine to
              sewing neat seams, curves and hems.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-700 sm:text-base">
              Build core sewing skills step by step through guided projects, and
              finish the course with pieces you made yourself.
            </p>
          </div>

          <div className="rounded-2xl bg-white px-6 py-2 shadow-sm">
            <ul className="divide-y divide-slate-200">
              <li className="flex items-center gap-4 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ebe3fb] text-[#6d00e6]">
                  <Spool className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-800 sm:text-base">
                  Thread and set up a machine
                </span>
              </li>

              <li className="flex items-center gap-4 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ebe3fb] text-[#6d00e6]">
                  <Waves className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-800 sm:text-base">
                  Sew straight and curved seams
                </span>
              </li>

              <li className="flex items-center gap-4 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ebe3fb] text-[#6d00e6]">
                  <Scissors className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-800 sm:text-base">
                  Cut fabric using a pattern
                </span>
              </li>

              <li className="flex items-center gap-4 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ebe3fb] text-[#6d00e6]">
                  <Shirt className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-800 sm:text-base">
                  Finish edges and simple hems
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </section>

    </>
  );
}