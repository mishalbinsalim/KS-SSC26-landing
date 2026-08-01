import { createFileRoute } from "@tanstack/react-router";

import { Nav } from "@/components/kss/Nav";
import { Hero } from "@/components/kss/Hero";
import { Medal } from "@/components/kss/Medal";
import { Guests } from "@/components/kss/Guests";
import { Gallery } from "@/components/kss/Gallery";
import { Reels } from "@/components/kss/Reels";
import { Fun } from "@/components/kss/Fun";
import { Rules } from "@/components/kss/Rules";
import { Faq } from "@/components/kss/Faq";
import { SiteFooter } from "@/components/kss/RegisterCta";

const title = "কৃতি শিক্ষার্থী সংবর্ধনা ২০২৬ — ১০ মিনিট স্কুল";
const description =
  "পেইড অনলাইন ব্যাচের সেরা A+ কৃতিদের জন্য দিনভর গান, খেলা, উপহার আর উৎসব। ফ্রি এন্ট্রি, আসন সীমিত — আজই রেজিস্ট্রেশন করো।";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Fun />
        <Medal />
        <Gallery />
        <Reels />

        <Guests />
        <Rules />
        <Faq />
      </main>
      <SiteFooter />

      {/* mobile sticky register bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hair bg-paper/95 p-3 backdrop-blur sm:hidden">
        <a
          href="/register"
          className="flex w-full cursor-pointer items-center justify-center rounded-full bg-cta-green px-6 py-3.5 font-semibold text-primary-foreground"
        >
          SSC 26 রেজিস্ট্রেশন করো
        </a>
      </div>
      <div className="h-[76px] sm:hidden" />
    </div>
  );
}
