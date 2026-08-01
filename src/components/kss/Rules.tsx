import { ClipboardCheck } from "lucide-react";
import { SectionHead } from "./SectionHead";

const rules = [
  { n: "01", title: "যোগ্যতা", body: "শুধু পেইড অনলাইন ব্যাচের A+ প্রাপ্ত শিক্ষার্থীরা অংশ নিতে পারবেন।" },
  { n: "02", title: "রেজিস্ট্রেশন বাধ্যতামূলক", body: "আগে থেকে রেজিস্ট্রেশন ও কনফার্মেশন ছাড়া প্রবেশ করা যাবে না।" },
  { n: "03", title: "প্রবেশপত্র ও পরিচয়পত্র", body: "ইনভাইট QR এবং স্টুডেন্ট আইডি সাথে আনতে হবে।" },
  { n: "04", title: "নির্ধারিত সময়", body: "অনুষ্ঠান শুরুর ৩০ মিনিট আগে উপস্থিত থাকতে অনুরোধ করা হলো।" },
  { n: "05", title: "পোশাক", body: "মার্জিত / স্মার্ট ক্যাজুয়াল পোশাক পরার অনুরোধ রইল।" },
  { n: "06", title: "অভিভাবক", body: "একজন অভিভাবক সাথে আসতে পারবেন (আসন সাপেক্ষে)।" },
];

export function Rules() {
  return (
    <section className="surface-sub px-5 py-20">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead
          eyebrow="অংশগ্রহণের নিয়ম"
          icon={ClipboardCheck}
          title={
            <>
              আসার আগে যা <span className="gold-text">জানা জরুরি</span>
            </>
          }
          body="নিয়মগুলো একবার দেখে নাও, যাতে অনুষ্ঠানের দিন কোনো ঝামেলা না হয়।"
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rules.map((r) => (
            <li key={r.n} className="card-flat card-lift p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-container-green font-mono text-sm font-bold text-on-container">
                {r.n}
              </span>
              <h3 className="mt-4 font-display text-base text-navy-ink">{r.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
