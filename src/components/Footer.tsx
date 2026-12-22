import { ArrowRight, ArrowUp, Briefcase, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer id="top" className="w-full bg-[#5100d8] py-10 text-white">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[2fr_0.9fr]">
          <div className="flex flex-col gap-5 rounded-2xl border border-white/15 bg-white/10 p-6 sm:flex-row sm:items-center">
            <MessageCircle className="h-10 w-10 shrink-0 rounded-xl bg-white p-2 text-violet-700" />

            <div className="flex-1">
              <h2 className="text-lg font-bold">Not sure which course fits you?</h2>
              <p className="mt-1 text-sm text-white/80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do
                eiusmod tempor incididunt.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="#"
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-violet-700"
              >
                Talk to an advisor
              </a>
              <a
                href="#"
                className="rounded-full border border-white/40 px-4 py-2 text-xs font-semibold"
              >
                View all courses
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#3d00a5] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Briefcase className="h-4 w-4" />
              Careers
              <span className="rounded-full bg-fuchsia-500 px-2 py-0.5 text-[10px]">
                We're hiring
              </span>
            </div>
            <h2 className="mt-3 font-bold">Teach what you love. Join our maker mentors.</h2>
            <p className="mt-2 text-xs text-white/80">
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod.
            </p>
            <a href="#" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold">
              View open roles <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="my-6 border-t border-white/20" />

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <p className="text-xl font-bold">courses indoha</p>
            <p className="mt-4 text-xs leading-5 text-white/80">
              A makers school in Doha. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-white/70">Adult Courses</h3>
            <a href="#" className="block py-1 text-xs">Wood working</a>
            <a href="#" className="block py-1 text-xs">Pottery</a>
            <a href="#" className="block py-1 text-xs">Sewing</a>
            <a href="#" className="block py-1 text-xs">Fiber</a>
            <a href="#" className="block py-1 text-xs">Fashion</a>
            <a href="#" className="block py-1 text-xs">Art</a>
            <a href="#" className="block py-1 text-xs">All courses</a>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-white/70">Kids &amp; Juniors</h3>
            <a href="#" className="block py-1 text-xs">Junior courses</a>
            <a href="#" className="block py-1 text-xs">Kids makers</a>
            <a href="#" className="block py-1 text-xs">Summer camp</a>
            <a href="#" className="block py-1 text-xs">Camp themes</a>
            <a href="#" className="block py-1 text-xs">Holiday camps</a>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-white/70">Events</h3>
            <a href="#" className="block py-1 text-xs">Team building</a>
            <a href="#" className="block py-1 text-xs">Private events</a>
            <a href="#" className="block py-1 text-xs">Birthday parties</a>
            <a href="#" className="block py-1 text-xs">Large groups</a>
            <a href="#" className="block py-1 text-xs">Gift cards</a>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-white/70">Company</h3>
            <a href="#" className="block py-1 text-xs">About us</a>
            <a href="#" className="block py-1 text-xs">Our studios</a>
            <a href="#" className="block py-1 text-xs">Mentors</a>
            <a href="#" className="block py-1 text-xs">Gallery</a>
            <a href="#" className="block py-1 text-xs">Careers</a>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-white/70">Help</h3>
            <a href="#" className="block py-1 text-xs">FAQs</a>
            <a href="#" className="block py-1 text-xs">Booking &amp; payments</a>
            <a href="#" className="block py-1 text-xs">Refunds &amp; credits</a>
            <a href="#" className="block py-1 text-xs">Talk to an advisor</a>
            <a href="#" className="block py-1 text-xs">Contact us</a>
          </div>
        </div>

        <div className="my-6 border-t border-white/20" />

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/90">
          <a href="#">Terms of service</a>
          <a href="#">Privacy policy</a>
          <a href="#">Cookie policy</a>
          <a href="#">Refund &amp; cancellation</a>
          <a href="#">House of rules</a>
          <a href="#">Safeguarding</a>
        </div>

        <div className="mt-7 flex items-center justify-between text-xs text-white/60">
          <p>2019-2027 coursesindoha. All rights reserved.</p>
          <a href="#top" className="flex items-center gap-2 font-semibold text-white">
            Back to top
            <ArrowUp className="h-5 w-5 rounded-full bg-white/15 p-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}