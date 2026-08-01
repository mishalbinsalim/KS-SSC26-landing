import { createFileRoute, Link } from "@tanstack/react-router";
import { LogoFullWhite } from "@/components/kss/Logo";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "ধন্যবাদ — কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬" },
      {
        name: "description",
        content: "তোমার রেজিস্ট্রেশন সফলভাবে গ্রহণ করা হয়েছে।",
      },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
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

      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-4xl text-white shadow-[0_15px_40px_-5px_rgba(251,191,36,0.5)]">
          ✓
        </div>

        <h1 className="mt-8 text-4xl font-extrabold text-white sm:text-5xl">
          ধন্যবাদ{" "}
          <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
            তোমাকে!
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
          তোমার রেজিস্ট্রেশন সফলভাবে গ্রহণ করা হয়েছে। খুব শীঘ্রই আমরা তোমার সাথে যোগাযোগ করবো — দেখা হবে
          কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬-এর উৎসবে!
        </p>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-5px_rgba(244,63,94,0.5)] transition-all hover:scale-105"
        >
          হোমে ফিরে যাও
        </Link>
      </section>
    </main>
  );
}
