import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { LogoFullWhite } from "@/components/kss/Logo";
import { submitRegistration } from "@/lib/submit-registration";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "রেজিস্ট্রেশন — কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬" },
      {
        name: "description",
        content: "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬-এ অংশ নিতে রেজিস্ট্রেশন করো।",
      },
    ],
  }),
  component: RegisterPage,
});

const boards = [
  "ঢাকা",
  "চট্টগ্রাম",
  "কুমিল্লা",
  "রাজশাহী",
  "যশোর",
  "বরিশাল",
  "সিলেট",
  "দিনাজপুর",
  "ময়মনসিংহ",
  "মাদ্রাসা",
  "কারিগরি",
  "অন্যান্য",
];

const groups = ["বিজ্ঞান", "মানবিক", "ব্যবসায় শিক্ষা"];

const courses = [
  "HSC 2027 Online Batch (PCMB)",
  "HSC 2027 Online Batch (BEI)",
  "Online Batch (Class 10)",
  "SSC 26 শেষ মুহূর্তের প্রস্তুতি কোর্স (Science)",
  "SSC 26 শেষ মুহূর্তের প্রস্তুতি কোর্স (Business Studies)",
  "SSC 26 শেষ মুহূর্তের প্রস্তুতি কোর্স (Humanities)",
  "ফাইনাল রিভিশন ক্লাস করেছি",
  "ফ্রি গ্রুপে নতুন যুক্ত হয়েছি",
  "ফ্রি ক্লাস দেখেছি বা সাজেশন ব্যবহার করেছি",
  "After SSC English",
  "ছিলাম না কোন কোর্সে!",
];

const fieldClass =
  "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-white/30 outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/40";

function RegisterPage() {
  const navigate = useNavigate();
  const submit = useServerFn(submitRegistration);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

  const toggleCourse = (value: string) => {
    setSelectedCourses((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value],
    );
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (selectedCourses.length === 0) {
      setError("অন্তত একটি কোর্স অপশন সিলেক্ট করো।");
      return;
    }

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      result: String(form.get("result") ?? ""),
      group: String(form.get("group") ?? ""),
      board: String(form.get("board") ?? ""),
      school: String(form.get("school") ?? ""),
      courses: selectedCourses,
      post: String(form.get("post") ?? ""),
    };

    setSubmitting(true);
    try {
      await submit({ data: payload });
      void navigate({ to: "/register/thank-you" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "সাবমিট ব্যর্থ হয়েছে। আবার চেষ্টা করো।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="flex justify-center pt-8">
        <a
          href="https://10minuteschool.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="10 Minute School"
        >
          <LogoFullWhite className="h-8 w-auto" />
        </a>
      </header>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            রেজিস্ট্রেশন <span className="text-amber-300">ফর্ম</span>
          </h1>
          <p className="mt-3 text-sm text-white/70">
            কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬-এ অংশ নিতে নিচের তথ্যগুলো পূরণ করো।
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8"
        >
          <label className="block text-left">
            <span className="mb-2 block text-sm font-semibold text-white">
              তোমার নাম ইংরেজিতে লিখ (২০২৬ সালের Marksheet অনুযায়ী){" "}
              <span className="text-rose-400">*</span>
            </span>
            <input required name="name" className={fieldClass} placeholder="Full name" />
          </label>

          <label className="block text-left">
            <span className="mb-2 block text-sm font-semibold text-white">
              তোমার ফোন নাম্বার (ইংরেজিতে) <span className="text-rose-400">*</span>
            </span>
            <input
              required
              type="tel"
              name="phone"
              pattern="[0-9]{11}"
              className={fieldClass}
              placeholder="01XXXXXXXXX"
            />
          </label>

          <label className="block text-left">
            <span className="mb-2 block text-sm font-semibold text-white">
              তোমার রেজাল্ট (A+, Golden A+; সাথে ইংরেজিতে GPA-টা লিখবে){" "}
              <span className="text-rose-400">*</span>
            </span>
            <input
              required
              name="result"
              className={fieldClass}
              placeholder="e.g. Golden A+ 5.00"
            />
          </label>

          <fieldset className="block text-left">
            <legend className="mb-2 block text-sm font-semibold text-white">
              তুমি কোন বিভাগ থেকে এস.এস.সি. পরীক্ষা দিয়েছো? <span className="text-rose-400">*</span>
            </legend>
            <div className="space-y-2">
              {groups.map((g) => (
                <label key={g} className="flex cursor-pointer items-center gap-2 text-white/90">
                  <input required type="radio" name="group" value={g} className="accent-amber-400" />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block text-left">
            <span className="mb-2 block text-sm font-semibold text-white">
              তুমি কোন বোর্ড থেকে এস এস সি দিয়েছো? <span className="text-rose-400">*</span>
            </span>
            <select required name="board" defaultValue="" className={fieldClass}>
              <option value="" disabled>
                সিলেক্ট করো
              </option>
              {boards.map((b) => (
                <option key={b} value={b} className="bg-slate-900">
                  {b}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-left">
            <span className="mb-2 block text-sm font-semibold text-white">
              তুমি কোন স্কুলে পড়াশুনা করেছো? <span className="text-rose-400">*</span>
            </span>
            <input required name="school" className={fieldClass} placeholder="School name" />
          </label>

          <fieldset className="block text-left">
            <legend className="mb-2 block text-sm font-semibold text-white">
              টেন মিনিট স্কুলের কোন কোর্সে ছিলে কখনো? <span className="text-rose-400">*</span>
            </legend>
            <div className="space-y-2">
              {courses.map((c) => (
                <label key={c} className="flex cursor-pointer items-start gap-2 text-white/90">
                  <input
                    type="checkbox"
                    className="mt-1 accent-amber-400"
                    checked={selectedCourses.includes(c)}
                    onChange={() => toggleCourse(c)}
                  />
                  <span>{c}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block text-left">
            <span className="mb-2 block text-sm font-semibold text-white">
              &apos;HSC 27 Star Students | 10MS&apos; Facebook গ্রুপে শেয়ার করা তোমার রেজাল্ট পোস্টের
              লিংক দাও <span className="text-rose-400">*</span>
            </span>
            <input
              required
              type="url"
              name="post"
              className={fieldClass}
              placeholder="https://facebook.com/..."
            />
          </label>

          {error && (
            <p className="rounded-lg border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-4 pt-2">
            <Link to="/" className="text-sm text-white/60 hover:text-white">
              ← ফিরে যাও
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-5px_rgba(244,63,94,0.5)] transition-all hover:scale-105 disabled:opacity-60"
            >
              {submitting ? "সাবমিট হচ্ছে..." : "সাবমিট"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
