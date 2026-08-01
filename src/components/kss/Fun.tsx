import { Camera, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHead } from "./SectionHead";

const sampleImages = [
  "https://cdn.10minuteschool.com/images/banners/_PI_9300_1785616003254.JPG",
  "https://cdn.10minuteschool.com/images/banners/_PI_9331_%281%29_1785616735845.jpg",
  "https://cdn.10minuteschool.com/images/banners/last_year_1785616812560.jpg",
];

const items = [
  { title: "ওয়েলকাম সেশন", images: sampleImages },
  { title: "জাতীয় সঙ্গীত", images: sampleImages },
  { title: "কলেজ লাইফ ব্লুপ্রিন্ট with আয়মান ভাই", images: sampleImages },
  { title: "স্টুডেন্টস-প্যারেন্টস গেইমস", images: sampleImages },
  { title: "Talk with Ayman Bhaia", images: sampleImages },
  { title: "গ্রুপ ফটো", images: sampleImages },
];

export function Fun() {
  const [sel, setSel] = useState(0);
  const [slide, setSlide] = useState(0);
  const active = items[sel];
  const images = active.images;

  useEffect(() => {
    setSlide(0);
  }, [sel]);

  const prev = () => setSlide((s) => (s - 1 + images.length) % images.length);
  const next = () => setSlide((s) => (s + 1) % images.length);

  return (
    <section id="fun" className="surface-sub px-5 py-20">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          align="left"
          eyebrow="কৃতি শিক্ষার্থী সংবর্ধনায় যা হয়"
          title={
            <>
              আমাদের মূল <span className="gold-text">কার্যক্রম ও আকর্ষণসমূহ</span>
            </>
          }
          body="সংবর্ধনার পাশাপাশি থাকছে দিনভর আয়োজন। যেকোনো কার্যক্রমে ক্লিক করে বিস্তারিত দেখুন।"
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((f, i) => {
              const isActive = i === sel;
              return (
                <button
                  key={f.title}
                  type="button"
                  onClick={() => setSel(i)}
                  aria-pressed={isActive}
                  className={`card-flat cursor-pointer p-5 text-left ${
                    isActive ? "border-brand bg-cream" : "card-lift"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg text-navy-ink">{f.title}</h3>
                    <span
                      className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${
                        isActive ? "border-brand bg-brand text-primary-foreground" : "border-hair"
                      }`}
                    >
                      {isActive && <Sparkles className="size-3" aria-hidden="true" />}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="card-flat h-fit p-6 lg:sticky lg:top-24">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-container-green text-on-container">
                <Camera className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl text-navy-ink">{active.title}</h3>
              </div>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-2xl bg-header-dark">
              <div className="relative aspect-video w-full">
                {images.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${active.title} — ছবি ${i + 1}`}
                    className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
                      i === slide ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={prev}
                aria-label="আগের ছবি"
                className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 text-navy-ink transition-colors duration-200 hover:bg-card"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="পরের ছবি"
                className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 text-navy-ink transition-colors duration-200 hover:bg-card"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`ছবি ${i + 1}`}
                    aria-current={i === slide}
                    onClick={() => setSlide(i)}
                    className={`size-2 cursor-pointer rounded-full transition-colors duration-200 ${
                      i === slide ? "bg-brand" : "bg-card/70 hover:bg-card"
                    }`}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
