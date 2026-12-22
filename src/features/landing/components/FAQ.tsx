import { ChevronDown, ChevronUp, Sprout, UsersRound, Armchair, ShieldCheck } from "lucide-react";
import Image from "next/image";

export function FAQ() {
  return (
    <>
    <section className="bg-white py-12">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <div className="mx-auto grid w-full grid-cols-1 items-center gap-8 rounded-3xl bg-purple-100 p-5 sm:grid-cols-2 sm:p-8 lg:gap-10 lg:p-12">       
             <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
                src="/why.svg" alt="Makers working on a sewing project" fill className="object-cover"
              />
            </div>
    
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Why coursesindoha
              </h2>
              <p className="mt-3 text-slate-600">
                Lorem ipsum dolor sit amet consectetur adipiscing elit optio quos
                voluptatum autem in in cumque occaecat.
              </p>
    
              <div className="mt-6">
                <div className="flex gap-4 border-b border-purple-200 py-4">
                  <Sprout className="h-12 w-12 shrink-0 rounded-full bg-purple-200 p-3 text-[#3730AA]" />
                  <div>
                    <h3 className="font-bold text-slate-900">Make from day one</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Guided, hands-on projects build skills step by step. Start
                      with the basics, then keep making your own work through
                      Resident Membership.
                    </p>
                  </div>
                </div>
    
                <div className="flex gap-4 border-b border-purple-200 py-4">
                  <UsersRound className="h-12 w-12 shrink-0 rounded-full bg-purple-200 p-3 text-[#3730AA]" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Learn from real makers
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Our mentors are carefully chosen makers who are friendly with
                      adults and children.
                    </p>
                  </div>
                </div>
    
                <div className="flex gap-4 border-b border-purple-200 py-4">
                  <Armchair className="h-12 w-12 rounded-full bg-purple-200 p-3 text-[#3730AA]" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Space to learn and make
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Make in a cosy, women-only and child-friendly space with
                      quality tools and materials.
                    </p>
                  </div>
                </div>
    
                <div className="flex gap-4 py-4">
                  <ShieldCheck className="h-12 w-12 rounded-full bg-purple-200 p-3 text-[#3730AA]" />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Trusted by makers and families
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      4,000+ families have trusted us to help their children and
                      teens learn and make.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>
        
    <section id="faqs" className="scroll-mt-[72px] bg-white py-12">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <header className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Elit sed do eiusmod tempor incididunt ut
          </p>
        </header>

        <div className="mt-8">
          <div className="flex justify-between gap-4 border-b border-slate-200 py-5">
            <div>
              <h3 className="font-bold text-slate-900">
                Ipsum dolor sit amet consectetur adipiscing?
              </h3>
              <p className="mt-3 text-sm leading-5 text-slate-600">
                Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua ut
                enim ad minim veniam quis nostrud exercitation ullamco laboris
                nisi ut aliquip.
              </p>
            </div>
            <ChevronDown className="h-5 w-5 shrink-0 text-black" />
          </div>

          <div className="flex justify-between gap-4 border-b border-slate-200 py-5">
            <h3 className="font-bold text-slate-900">
              Adipiscing elit sed do eiusmod tempor incididunt?
            </h3>
            <ChevronUp className="h-5 w-5 shrink-0 text-black" />
          </div>

          <div className="flex justify-between gap-4 border-b border-slate-200 py-5">
            <h3 className="font-bold text-slate-900">
              Tempor incididunt ut labore et dolore magna aliqua?
            </h3>
            <ChevronUp className="h-5 w-5 shrink-0 text-black" />
          </div>

          <div className="flex justify-between gap-4 border-b border-slate-200 py-5">
            <h3 className="font-bold text-slate-900">
              Dolore magna aliqua ut enim ad?
            </h3>
            <ChevronUp className="h-5 w-5 shrink-0 text-black" />
          </div>

          <div className="flex justify-between gap-4 border-b border-slate-200 py-5">
            <h3 className="font-bold text-slate-900">
              Ad minim veniam quis nostrud exercitation ullamco?
            </h3>
            <ChevronUp className="h-5 w-5 shrink-0 text-black" />
          </div>
        </div>
      </div>
    </section>

    

    </>
  );
}