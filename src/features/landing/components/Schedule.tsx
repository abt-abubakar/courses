export function Schedule() {
    return (
        <section id="schedule" className="scroll-mt-[72px] w-full bg-white py-12">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <header className="text-center">
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    Choose your batch
                </h2>

                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                    Loreum ipsum loreum ipsim Loreum Loreum
                </p>
            </header>

            <div className="mt-8 flex flex-wrap items-center gap-5">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-black ">
                    <option>Location: All</option>
                </select>

                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-black text-sm ">
                    <option>Batch: All</option>
                </select>

                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-black text-sm ">
                    <option>Month: All</option>
                </select>

                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-black text-sm ">
                    <option>Pace: All</option>
                </select>

                <button type="button" className="text-sm text-slate-600 underline">
                    Clear filters
                </button>

                <button type="button" className="ml-auto rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 ">
                    Private booking
                </button>
            </div>

            <div className="mt-5 space-y-5">
               <div className="grid grid-cols-2 gap-5 p-5 text-sm sm:grid-cols-3 md:grid-cols-6 overflow-hidden rounded-xl border bg-purple-200 px-5 py-4 sm:px-6">
                    <div>
                        <p className="text-slate-400">Dates</p>
                        <p className="mt-1 font-bold text-slate-800">05 Oct - 26 Oct</p>
                        <p className="mt-1 text-xs text-slate-700">coursesindoha Studio</p>
                        <p className="mt-1 text-xs text-slate-700">Lusail Marina</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Schedule</p>
                        <p className="mt-1 font-bold text-slate-800">Morning batch</p>
                        <p className="mt-1 text-xs text-slate-700">9-11 AM</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Days</p>
                        <p className="mt-1 font-bold text-slate-800">Sun &amp; Tue</p></div>
                    <div>
                        <p className="text-slate-400">Pace</p>
                        <p className="mt-1 font-bold text-slate-800">Twice a week</p>
                        <p className="mt-1 text-xs text-slate-700">8 sessions</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Fees</p>
                        <p className="mt-1 font-bold text-slate-800">QAR 2,200</p>
                    </div>
                    <div className="col-span-2 flex flex-col items-start gap-3 sm:col-span-1">
                        <button type="button" className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white hover:bg-violet-700">
                            Start enrollment
                        </button>

                        <span className="rounded-full border border-red-100 bg-red-50 px-4 py-1 text-xs text-red-800">
                            3 spots left
                        </span>
                    </div>
               </div>

               <div className="grid grid-cols-2 gap-5 p-5 text-sm sm:grid-cols-3 md:grid-cols-6 overflow-hidden rounded-xl border bg-green-100 px-5 py-4 sm:px-6">
                    <div>
                        <p className="text-slate-400">Dates</p>
                        <p className="mt-1 font-bold text-slate-800">05 Oct - 26 Oct</p>
                        <p className="mt-1 text-xs text-slate-700">coursesindoha Studio</p>
                        <p className="mt-1 text-xs text-slate-700">Lusail Marina</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Schedule</p>
                        <p className="mt-1 font-bold text-slate-800">Morning batch</p>
                        <p className="mt-1 text-xs text-slate-700">9-11 AM</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Days</p>
                        <p className="mt-1 font-bold text-slate-800">Sun &amp; Tue</p></div>
                    <div>
                        <p className="text-slate-400">Pace</p>
                        <p className="mt-1 font-bold text-slate-800">Twice a week</p>
                        <p className="mt-1 text-xs text-slate-700">8 sessions</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Fees</p>
                        <p className="mt-1 font-bold text-slate-800">QAR 2,200</p>
                    </div>
                    <div className="col-span-2 flex flex-col items-start gap-3 sm:col-span-1">
                        <button type="button" className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white hover:bg-violet-700">
                            Start enrollment
                        </button>

                        <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-1 text-xs text-blue-800">
                            Full
                        </span>
                    </div>
               </div>

               <div className="grid grid-cols-2 gap-5 p-5 text-sm sm:grid-cols-3 md:grid-cols-6 overflow-hidden rounded-xl border bg-purple-200 px-5 py-4 sm:px-6">
                    <div>
                        <p className="text-slate-400">Dates</p>
                        <p className="mt-1 font-bold text-slate-800">05 Oct - 26 Oct</p>
                        <p className="mt-1 text-xs text-slate-700">coursesindoha Studio</p>
                        <p className="mt-1 text-xs text-slate-700">Lusail Marina</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Schedule</p>
                        <p className="mt-1 font-bold text-slate-800">Morning batch</p>
                        <p className="mt-1 text-xs text-slate-700">9-11 AM</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Days</p>
                        <p className="mt-1 font-bold text-slate-800">Sun &amp; Tue</p></div>
                    <div>
                        <p className="text-slate-400">Pace</p>
                        <p className="mt-1 font-bold text-slate-800">Twice a week</p>
                        <p className="mt-1 text-xs text-slate-700">8 sessions</p>
                    </div>
                    <div>
                        <p className="text-slate-400">Fees</p>
                        <p className="mt-1 font-bold text-slate-800">QAR 2,200</p>
                    </div>
                    <div className="col-span-2 flex flex-col items-start gap-3 sm:col-span-1">
                        <button type="button" className="rounded-lg bg-violet-600 px-5 py-2.5 font-semibold text-white hover:bg-violet-700">
                            Start enrollment
                        </button>

                        <span className="rounded-full border border-red-100 bg-red-50 px-4 py-1 text-xs text-red-800">
                            3 spots left
                        </span>
                    </div>
               </div>
                
                <div className="mt-5 text-center">
                    <button type="button" className="rounded-full border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-700">
                       View all batches
                    </button>
                </div>
            </div> 

          </div>
        </section>
    )
}