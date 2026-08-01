import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { LogoFullWhite } from "@/components/kss/Logo";

export const Route = createFileRoute("/register/thank-you")({
  head: () => ({
    meta: [
      { title: "ধন্যবাদ — কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬" },
      {
        name: "description",
        content: "রেজিস্ট্রেশন সম্পন্ন হয়েছে। সিলেক্টেড হলে আমরা যোগাযোগ করব।",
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

      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-container-green text-on-container">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>

        <h1 className="mt-6 font-display text-3xl font-extrabold text-white sm:text-4xl">
          ধন্যবাদ! <span className="gold-text">রেজিস্ট্রেশন সম্পন্ন</span>
        </h1>

        <p className="mt-4 text-base leading-relaxed text-white/75">
          তোমার রেজিস্ট্রেশন সফলভাবে জমা হয়েছে।
        </p>
        <p className="mt-3 text-base leading-relaxed text-white/75">
          কৃতি শিক্ষার্থী সংবর্ধনায় <b className="text-white">সিলেক্টেড হলে</b> আমরা তোমার সাথে যোগাযোগ
          করব। ধৈর্য ধরে অপেক্ষা করো!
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
