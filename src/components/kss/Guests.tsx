import { useState } from "react";
import { Award, UserRound } from "lucide-react";
import { SectionHead } from "./SectionHead";

const students = [
  {
    bn: "সামিউল ইসলাম চৌধুরী",
    en: "Samiul Islam Chowdhury",
    school: "Active Lead, School Science Club",
    badge: "Dual Champion Badge",
    photo: "",
    selected: [
      { title: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৪", subtitle: "Hardware Rookie · Basic Electronics" },
      { title: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৫", subtitle: "Apex Star Innovator · IoT Cloud" },
    ],
  },
  {
    bn: "আয়েশা সিদ্দিকা প্রভা",
    en: "Ayesha Siddiqua Prova",
    school: "Debate Captain, City College",
    badge: "The Stage Sovereign",
    photo: "",
    selected: [
      { title: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৪", subtitle: "Rising Voice · First Stage Speech" },
      { title: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৫", subtitle: "National Best Speaker · Debate Lead" },
    ],
  },
  {
    bn: "তানভীর আহমেদ শান্ত",
    en: "Tanvir Ahmed Shanto",
    school: "Programming Mentor, Peer Circle",
    badge: "Ultimate Logic Core",
    photo: "",
    selected: [
      { title: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৪", subtitle: "Fast Learner · Algorithm Basics" },
      { title: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৫", subtitle: "Golden Logic Medalist · Contest Captain" },
    ],
  },
];

export function Guests() {
  const [sel, setSel] = useState(0);
  const s = students[sel];

  return (
    <section id="guests" className="px-5 py-20">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          eyebrow="Dual Champoins"
          title={
            <>
              যাঁরা অংশ নিয়েছেন <span className="gold-text">উভয় আয়োজনে!</span>
            </>
          }
          body="দুই বছরই যোগ্যতা অর্জন করা তরুণ স্বপ্নদ্রষ্টাদের অসাধারণ রূপান্তর দেখুন।"
        />

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col">
            <span className="mono-label text-ash">Dual Champion Students:</span>
            <div className="mt-3 max-h-[332px] space-y-3 overflow-y-auto pe-1 [scrollbar-width:thin]">
              {students.map((st, i) => (
                <button
                  key={st.en}
                  type="button"
                  onClick={() => setSel(i)}
                  aria-pressed={i === sel}
                  className={`card-flat flex w-full cursor-pointer items-center gap-4 p-4 text-left ${
                    i === sel ? "border-brand bg-cream" : "card-lift"
                  }`}
                >
                  <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-hair bg-paper-2 text-ash">
                    {st.photo ? (
                      <img src={st.photo} alt="" className="size-full object-cover" />
                    ) : (
                      <UserRound className="size-6" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base text-navy-ink">{st.bn}</h3>
                    <p className="truncate text-sm text-ash">{st.school}</p>
                    <span className="mono-label mt-1.5 inline-block rounded-md bg-container-green px-2 py-0.5 text-[0.58rem] text-on-container">
                      {st.badge}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <article className="card-flat flex h-full min-h-full flex-col p-6 md:p-8">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border border-brand/40 bg-container-green text-on-container">
                  {s.photo ? (
                    <img src={s.photo} alt="" className="size-full object-cover" />
                  ) : (
                    <UserRound className="size-7" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h3 className="font-display text-xl text-navy-ink">{s.bn}</h3>
                  <p className="text-sm text-ash">{s.school}</p>
                </div>
              </div>
              <span
                className="grid size-10 shrink-0 place-items-center rounded-full bg-cta-green text-primary-foreground"
                title={s.badge}
                aria-label={s.badge}
              >
                <Award className="size-5" aria-hidden="true" />
              </span>
            </header>

            <div className="mt-8 flex min-h-0 flex-1 flex-col gap-4 sm:flex-row sm:items-stretch">
              <div className="mx-auto aspect-[3/4] w-[120px] shrink-0 overflow-hidden rounded-xl border border-hair bg-paper-2 sm:mx-0 sm:h-auto sm:w-[140px]">
                {s.photo ? (
                  <img src={s.photo} alt={s.bn} className="size-full object-cover" />
                ) : (
                  <div className="grid size-full min-h-[160px] place-items-center text-ash">
                    <UserRound className="size-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
                {s.selected.map((item) => (
                  <div key={item.title} className="flex flex-col justify-center rounded-2xl bg-paper-2 p-4">
                    <h4 className="font-display text-[0.98rem] leading-snug text-navy-ink">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ash">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
