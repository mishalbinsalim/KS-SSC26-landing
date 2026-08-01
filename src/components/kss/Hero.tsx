import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, Play, Ticket, Users } from "lucide-react";

const bn = (n: number) =>
  n.toString().padStart(2, "0").replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

const TARGET = new Date("2026-12-18T09:00:00+06:00").getTime();
const HERO_REEL = {
  id: "-XlnFpI0MpY",
  bn: "কৃতি শিক্ষার্থীদের গল্প",
  en: "Achievers Story",
};

function useCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, TARGET - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (left === null) return null;
  const s = Math.floor(left / 1000);
  return [
    { v: Math.floor(s / 86400), l: "দিন" },
    { v: Math.floor((s % 86400) / 3600), l: "ঘণ্টা" },
    { v: Math.floor((s % 3600) / 60), l: "মিনিট" },
    { v: s % 60, l: "সেকেন্ড" },
  ];
}

export function Hero() {
  const parts = useCountdown();
  const [reelPlaying, setReelPlaying] = useState(false);

  return (
    <section id="top" className="px-5 pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto grid max-w-[1280px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        {/* left column */}
        <div className="reveal-up min-w-0">
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.25rem)] leading-[1.15] text-navy-ink">
            কৃতি শিক্ষার্থী <span className="gold-text">সংবর্ধনা</span>
          </h1>

          <p className="mt-6 max-w-[720px] text-[1.02rem] leading-relaxed text-slate-ink">
            পেইড অনলাইন ব্যাচের সেরা A+ কৃতিদের জাতীয় মঞ্চ। <b className="text-navy-ink">২০২৪ ও ২০২৫</b> সালের
            সাফল্যের পর সংবর্ধনা ফিরছে আরও বড় আয়োজন, ভারী গৌরব মেডেল আর সারাজীবনের স্মৃতি নিয়ে।
          </p>

          <div className="card-flat mt-8 p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="mono-label inline-flex items-center gap-2 text-ash">
                <Users className="size-4 text-link-green" aria-hidden="true" /> রেজিস্ট্রেশনের সময় বাকি
              </span>
              <span className="mono-label rounded-full bg-container-green px-2.5 py-1 text-[0.62rem] text-on-container">
                SSC 26
              </span>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-3" aria-live="off">
              {(parts ?? [{ l: "দিন" }, { l: "ঘণ্টা" }, { l: "মিনিট" }, { l: "সেকেন্ড" }]).map((p) => (
                <div key={p.l} className="rounded-xl bg-paper-2 py-4 text-center">
                  <div className="font-mono text-[1.6rem] leading-none font-bold text-link-green tabular-nums">
                    {"v" in p ? bn(p.v as number) : "০০"}
                  </div>
                  <div className="mono-label mt-2 text-[0.6rem] text-ash">{p.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <Link
              to="/register"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-cta-green px-7 py-3.5 font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
            >
              রেজিস্ট্রেশন চলছে <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-4 max-w-[560px] text-sm leading-relaxed text-ash">
              শুধুমাত্র SSC 26 শিক্ষার্থীদের জন্য! কৃতি শিক্ষার্থী সংবর্ধনা তে সিলেক্টেড হলে তোমার সাথে যোগাযোগ করা
              হবে!
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ash">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4 text-link-green" aria-hidden="true" /> ১৮ ডিসেম্বর ২০২৬
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-link-green" aria-hidden="true" /> ঢাকা · ভেন্যু শীঘ্রই
            </span>
            <span className="inline-flex items-center gap-2">
              <Ticket className="size-4 text-link-green" aria-hidden="true" /> ফ্রি এন্ট্রি · আসন সীমিত
            </span>
          </div>
        </div>

        {/* right column — fixed width so the 9:16 reel doesn't collapse in an auto grid track */}
        <div className="card-flat mx-auto w-[min(100%,280px)] shrink-0 overflow-hidden sm:w-[300px] lg:mx-0">
          <div className="relative aspect-[9/16] w-full overflow-hidden bg-header-dark">
            {reelPlaying ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${HERO_REEL.id}?autoplay=1&rel=0&playsinline=1`}
                title={HERO_REEL.bn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setReelPlaying(true)}
                aria-label={`${HERO_REEL.bn} শর্টসটি চালান`}
                className="group absolute inset-0 size-full cursor-pointer"
              >
                <img
                  src={`https://i.ytimg.com/vi/${HERO_REEL.id}/hqdefault.jpg`}
                  alt={`${HERO_REEL.bn} — ${HERO_REEL.en} ইউটিউব শর্টস থাম্বনেইল`}
                  className="size-full scale-[1.45] object-cover transition-transform duration-500 group-hover:scale-[1.55]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-16 place-items-center rounded-full bg-cta-green text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
                  </span>
                </span>
                <span className="mono-label absolute bottom-4 left-4 z-2 text-[0.65rem] text-primary-foreground/85">
                  {HERO_REEL.en}
                </span>
                <span className="mono-label absolute right-4 bottom-4 z-2 text-[0.65rem] text-primary-foreground/85">
                  YouTube Short
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
