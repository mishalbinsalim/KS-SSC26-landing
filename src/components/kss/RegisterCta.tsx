import { LogoFullWhite } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-hair px-5 py-12">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-3 text-center">
        <LogoFullWhite className="h-7 w-auto" />
        <p className="font-display text-base text-navy-ink">
          ১০ মিনিট স্কুল কৃতি শিক্ষার্থী ফোরাম · সংবর্ধনা ২০২৬
        </p>
        <p className="mx-auto max-w-[560px] text-sm text-slate-ink">
          বাংলাদেশের মেধাবী কিশোর-কিশোরীদের উদযাপনের এক প্রিমিয়াম আয়োজন। ডিজিটাল সাক্ষরতা, রোবোটিক্স, লজিক ও মঞ্চ
          দক্ষতাকে এগিয়ে নিতে।
        </p>
        <p className="mono-label text-[0.62rem] text-ash">© 2026 10 Minute School. All rights reserved.</p>
      </div>
    </footer>
  );
}
