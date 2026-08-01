import { useCallback, useEffect, useRef, useState } from "react";
import { Medal as MedalIcon, RotateCw } from "lucide-react";
import { SectionHead } from "./SectionHead";

const THICKNESS = 10;
const HALF = THICKNESS / 2;
const MEDAL_FRONT = "/medal.png";
const MEDAL_BACK = "/medal-back.png?v=3";

const specs = [
  { label: "এখন পর্যন্ত পেয়েছে", value: "মাত্র ৮৫৭৬ জন কৃতি শিক্ষার্থী" },
  { label: "এই বছর পাবে", value: "মাত্র ৩০০০ জন শিক্ষার্থী" },
  { label: "ইউনিক পরিচয় বহন করে", value: "Super Students যারা মাইলস্টোন ছুতে পেরেছে" },
  { label: "দেশ সেরাদের কমিউনিটি", value: "৬৪ জেলার শিক্ষার্থী" },
  { label: "তোমাকে চিনবে সারাদেশ", value: "10 Minute School এ ফিচার হওয়ার সুযোগ" },
];

const facts = [
  {
    title: "কৃতি শিক্ষার্থী মেডেল",
    body: "কৃতি শিক্ষার্থীর মূল পরিচয় বহনকারী কেন্দ্রবিন্দু এই মেডেল। গত বছর হাজার হাজার শিক্ষার্থীর মধ্যে শুধুমাত্র ৫১৭৯ জন পেয়েছে এই মেডেল।",
  },
  {
    title: "Super Students দের পরিচয়",
    body: "এই মেডেল 10 Minute School এর Super Students দের করে তুলে অনন্য! নিজেদের মাইলস্টোন ছুতে পারার গল্প থাকে প্রতিটি মেডেলে",
  },
  {
    title: "আজীবনের সম্মান",
    body: "এই মেডেল শুধু একটি পুরস্কার নয় — তোমার পরিশ্রম, ধৈর্য আর সাফল্যের জীবন্ত প্রমাণ, যা পরিবার ও শিক্ষকদের সামনে গর্বের সাথে রাখা যায়।",
  },
];

export function Medal() {
  const [angle, setAngle] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const onDown = useCallback((clientX: number) => {
    dragging.current = true;
    lastX.current = clientX;
  }, []);

  useEffect(() => {
    const move = (clientX: number) => {
      if (!dragging.current) return;
      const dx = clientX - lastX.current;
      lastX.current = clientX;
      setAngle((a) => a + dx * 0.6);
    };
    const onMouseMove = (e: MouseEvent) => move(e.clientX);
    const onTouchMove = (e: TouchEvent) => move(e.touches[0].clientX);
    const stop = () => {
      dragging.current = false;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchend", stop);
    };
  }, []);

  return (
    <section id="medal" className="px-5 py-20">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          eyebrow="কৃতি শিক্ষার্থী মেডেল"
          title={
            <>
              সংবর্ধনার <span className="gold-text">মহা গৌরব মেডেল</span>
            </>
          }
          body="প্রতিটি কৃতি শিক্ষার্থী পাবে এই সম্মাননা মেডেল। ড্র্যাগ করে ৩৬০° ঘুরিয়ে দেখো।"
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.85fr_1.1fr_0.85fr]">
          <div className="grid gap-4">
            {facts.map((f) => (
              <article key={f.title} className="card-flat card-lift p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base text-navy-ink">{f.title}</h3>
                  <MedalIcon className="size-4 shrink-0 text-link-green" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">{f.body}</p>
              </article>
            ))}
          </div>

          <div className="card-flat relative grid min-h-[480px] place-items-center overflow-hidden bg-paper-2/60 p-8">
            <span className="mono-label absolute top-5 left-1/2 z-2 -translate-x-1/2 rounded-full border border-hair bg-card px-3 py-1.5 text-[0.62rem] text-navy-ink">
              24K Surface
            </span>

            <div
              className="relative w-full max-w-[300px] cursor-grab touch-none aspect-[455/548] [perspective:1200px] select-none active:cursor-grabbing"
              onMouseDown={(e) => onDown(e.clientX)}
              onTouchStart={(e) => onDown(e.touches[0].clientX)}
              role="img"
              aria-label="ঘূর্ণায়মান গৌরব মেডেল — ড্র্যাগ করে ঘোরান"
            >
              <div
                className="relative size-full [transform-style:preserve-3d]"
                style={{ transform: `rotateX(-6deg) rotateY(${angle}deg)` }}
              >
                {Array.from({ length: THICKNESS }, (_, i) => (
                  <img
                    key={i}
                    src={MEDAL_BACK}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="pointer-events-none absolute inset-0 size-full object-contain"
                    style={{ transform: `translateZ(${i - HALF + 0.5}px)` }}
                  />
                ))}

                <div
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{ transform: `translateZ(${HALF}px)` }}
                >
                  <img
                    src={MEDAL_FRONT}
                    alt=""
                    draggable={false}
                    className="size-full object-contain"
                  />
                </div>

                <div
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(180deg) translateZ(${HALF}px)` }}
                >
                  <img
                    src={MEDAL_BACK}
                    alt=""
                    draggable={false}
                    className="size-full object-contain"
                  />
                </div>
              </div>
            </div>

            <span className="mono-label absolute bottom-5 left-1/2 z-2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-hair bg-card px-3 py-1.5 text-[0.62rem] text-navy-ink">
              <RotateCw className="size-3.5 text-link-green" aria-hidden="true" /> Drag to rotate
            </span>
          </div>

          <div className="grid gap-4">
            {specs.map((s) => (
              <div key={s.label} className="card-flat flex items-center gap-4 p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-container-green text-on-container">
                  <MedalIcon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm text-ash">{s.label}</div>
                  <div className="gold-text mt-0.5 text-sm font-semibold leading-snug">{s.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
