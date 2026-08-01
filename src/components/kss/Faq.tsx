import { useState } from "react";
import { MessageCircleQuestion, Plus } from "lucide-react";
import { SectionHead } from "./SectionHead";

const faqs = [
  {
    q: "কারা এই সংবর্ধনায় অংশ নিতে পারবে?",
    a: "১০ মিনিট স্কুলের পেইড অনলাইন ব্যাচে ভর্তি হয়ে পরীক্ষায় A+ পাওয়া কৃতি শিক্ষার্থীরা।",
  },
  {
    q: "রেজিস্ট্রেশন ফি আছে কি?",
    a: "না, নির্বাচিত কৃতি শিক্ষার্থীদের জন্য অংশগ্রহণ সম্পূর্ণ ফ্রি। শুধু আগে থেকে রেজিস্ট্রেশন করতে হবে।",
  },
  {
    q: "অভিভাবক কি সাথে আসতে পারবেন?",
    a: "হ্যাঁ, একজন অভিভাবক আসন সাপেক্ষে আসতে পারবেন। রেজিস্ট্রেশনের সময় উল্লেখ করতে হবে।",
  },
  {
    q: "অনুষ্ঠান কোথায় ও কখন হবে?",
    a: "ভেন্যু ও তারিখ রেজিস্ট্রেশন শেষে ইমেইল/SMS-এর মাধ্যমে জানিয়ে দেওয়া হবে।",
  },
  {
    q: "কী কী সাথে আনতে হবে?",
    a: "ইনভাইট QR কোড এবং একটি ছবিযুক্ত পরিচয়পত্র (স্টুডেন্ট আইডি) সাথে আনবেন।",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-5 py-20">
      <div className="mx-auto max-w-[880px]">
        <SectionHead
          eyebrow="প্রশ্নোত্তর"
          icon={MessageCircleQuestion}
          title={
            <>
              সচরাচর <span className="gold-text">জিজ্ঞাসা</span>
            </>
          }
          body="আরও প্রশ্ন থাকলে রেজিস্ট্রেশনের পর সাপোর্ট টিম যোগাযোগ করবে।"
        />
        <div className="mt-10 grid gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border bg-card transition-colors duration-200 ${
                  isOpen ? "border-brand" : "border-hair"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="min-w-0 font-medium text-navy-ink">{f.q}</span>
                  <Plus
                    className={`size-5 shrink-0 text-link-green transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="dashed-rule mx-6 mb-5 pt-4 text-sm leading-relaxed text-slate-ink">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
