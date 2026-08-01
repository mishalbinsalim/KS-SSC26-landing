import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { SectionHead } from "./SectionHead";

const reels = [
  { id: "-XlnFpI0MpY", label: "কৃতি শিক্ষার্থীদের গল্প" },
  { id: "-SUFbLGMBgA", label: "HSC ও SSC প্রস্তুতি" },
  { id: "9sVsRcsHojg", label: "ক্লাস ৬–৮ এর জন্য" },
  { id: "Gx_oBn6Pcxw", label: "১০ মিনিট স্কুল স্টুডিও" },
  { id: "hlFHAswP750", label: "আয়মান সাদিকের গল্প" },
  { id: "4LPb6EG4c80", label: "অনলাইন ব্যাচ ঘোষণা" },
  { id: "KUJNri9-eWU", label: "রেজাল্ট ডে শুভেচ্ছা" },
  { id: "EgDFG0i5duY", label: "লাইভ সেশন ঝলক" },
  { id: "rYUTeb2VeZ4", label: "নম্বর নিয়ে সত্যি কথা" },
  { id: "BsuFObWcAzI", label: "স্টাডি মোটিভেশন" },
  { id: "JGb1XN51UTs", label: "পরীক্ষার কৌশল" },
  { id: "06PlFGSrm1s", label: "প্রতিদিনের রুটিন" },
];

export function Reels() {
  const [active, setActive] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    railRef.current?.scrollBy({ left: dir * 560, behavior: "smooth" });
  };

  return (
    <section id="reels" className="px-5 py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            align="left"
            eyebrow="সেরা কিছু মূহুর্ত"
            title={
              <>
                এক ট্যাপেই দেখে নাও <span className="gold-text">সেরা মুহূর্তগুলো</span>
              </>
            }
            body="Super Students দের সাথে Super Teachers, প্রতিটি মূহুর্তই দারণ"
          />
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="আগের রিলস"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-hair bg-card text-navy-ink transition-colors duration-200 hover:border-brand hover:text-brand"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="পরের রিলস"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-hair bg-card text-navy-ink transition-colors duration-200 hover:border-brand hover:text-brand"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {reels.map((r) => {
            const isActive = active === r.id;
            return (
              <article
                key={r.id}
                className="card-flat card-lift relative h-[300px] w-[170px] shrink-0 snap-start overflow-hidden sm:h-[340px] sm:w-[190px]"
              >
                <div className="relative size-full overflow-hidden bg-header-dark">
                  {isActive ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${r.id}?autoplay=1&rel=0&playsinline=1`}
                      title={r.label}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 size-full"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActive(r.id)}
                      aria-label={`${r.label} শর্টসটি চালান`}
                      className="group absolute inset-0 size-full cursor-pointer"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${r.id}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="size-full scale-[1.45] object-cover transition-transform duration-500 group-hover:scale-[1.55]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="grid size-12 place-items-center rounded-full bg-brand text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play className="size-5 translate-x-[2px] fill-current" aria-hidden="true" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-2 text-center text-sm text-ash md:hidden">← স্ক্রল করে আরও রিলস দেখো →</p>
      </div>
    </section>
  );
}
