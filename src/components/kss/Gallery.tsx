import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

type Shot = {
  year: "২০২৪" | "২০২৫";
  src: string;
};

const samplePhotos = [
  "https://cdn.10minuteschool.com/images/banners/_PI_9300_1785616003254.JPG",
  "https://cdn.10minuteschool.com/images/banners/_PI_9331_%281%29_1785616735845.jpg",
  "https://cdn.10minuteschool.com/images/banners/last_year_1785616812560.jpg",
];

const shots: Shot[] = [
  { year: "২০২৪", src: samplePhotos[0] },
  { year: "২০২৫", src: samplePhotos[1] },
  { year: "২০২৪", src: samplePhotos[2] },
  { year: "২০২৫", src: samplePhotos[0] },
  { year: "২০২৪", src: samplePhotos[1] },
  { year: "২০২৫", src: samplePhotos[2] },
  { year: "২০২৪", src: samplePhotos[1] },
  { year: "২০২৫", src: samplePhotos[0] },
  { year: "২০২৪", src: samplePhotos[2] },
  { year: "২০২৫", src: samplePhotos[1] },
  { year: "২০২৪", src: samplePhotos[0] },
  { year: "২০২৫", src: samplePhotos[2] },
];

const years = ["All Years", "২০২৪", "২০২৫"] as const;
const PAGE_SIZE = 6;

export function Gallery() {
  const [year, setYear] = useState<(typeof years)[number]>("All Years");
  const [page, setPage] = useState(0);

  const list = shots.filter((s) => year === "All Years" || s.year === year);
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const visible = list.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  useEffect(() => {
    setPage(0);
  }, [year]);

  const prev = () => setPage((p) => (p - 1 + pageCount) % pageCount);
  const next = () => setPage((p) => (p + 1) % pageCount);

  return (
    <section id="gallery" className="surface-sub px-5 py-20">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          eyebrow="Photo Gallery"
          title={
            <>
              ২০২৪ ও ২০২৫ সালের <span className="gold-text">কৃতি শিক্ষার্থী সংবর্ধনা</span>
            </>
          }
          body="আগের আয়োজনের পথ ধরে হেঁটে আসুন — সেশন, ফাইনাল মঞ্চ, আবেগঘন জয় আর কনফেত্তির ঝলক।"
        />

        <div className="card-flat mt-10 flex flex-wrap items-center gap-2 p-4">
          <span className="mono-label mr-1 text-ash">Year:</span>
          {years.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              aria-pressed={year === y}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                year === y
                  ? "bg-link-green text-primary-foreground"
                  : "border border-hair text-slate-ink hover:bg-paper-2"
              }`}
            >
              {y}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s, i) => (
            <figure key={`${s.year}-${s.src}-${safePage}-${i}`} className="card-flat overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden bg-header-dark">
                <img
                  src={s.src}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
                <span className="mono-label absolute top-3 left-3 z-2 rounded-full bg-card/90 px-2.5 py-1 text-[0.6rem] text-navy-ink">
                  {s.year}
                </span>
              </div>
            </figure>
          ))}
        </div>

        {list.length > PAGE_SIZE && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="আগের ছবি"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-hair bg-card text-navy-ink transition-colors duration-200 hover:border-brand hover:text-brand"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <span className="mono-label text-ash">
              {safePage + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="পরের ছবি"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-hair bg-card text-navy-ink transition-colors duration-200 hover:border-brand hover:text-brand"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
