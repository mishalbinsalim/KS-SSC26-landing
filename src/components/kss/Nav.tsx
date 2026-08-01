import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { LogoFullWhite } from "./Logo";

const links = [
  { href: "#fun", label: "আয়োজন ও সেশন" },
  { href: "#medal", label: "গৌরব মেডেল" },
  { href: "#gallery", label: "স্মৃতি গ্যালারি" },
  { href: "#reels", label: "রিলস" },
  { href: "#guests", label: "কৃতি শিক্ষার্থী" },
  { href: "#faq", label: "মুহূর্ত ও মূল্যায়ন" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(links[0].href);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(`#${current}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="flex shrink-0 cursor-pointer items-center" aria-label="১০ মিনিট স্কুল — হোম">
          <LogoFullWhite className="h-[26px] w-auto" />
        </a>

        <nav aria-label="প্রধান মেনু" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors duration-200 ${
                  isActive ? "bg-cream text-link-green" : "text-slate-ink hover:bg-paper-2 hover:text-navy-ink"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
            <Link
              to="/register"
              className="hidden cursor-pointer items-center rounded-full bg-cta-green px-6 py-2.5 text-sm font-bold tracking-wide text-primary-foreground transition-colors duration-200 hover:bg-brand-deep sm:inline-flex"
            >
              SSC 26 রেজিস্ট্রেশন করো
            </Link>
          <button
            type="button"
            aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 cursor-pointer place-items-center rounded-xl border border-hair text-navy-ink transition-colors duration-200 hover:bg-paper-2 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="মোবাইল মেনু" className="border-t border-hair bg-card px-4 py-2 lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block cursor-pointer rounded-xl px-3 py-3 text-sm font-medium text-slate-ink transition-colors duration-200 hover:bg-paper-2 hover:text-link-green"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/register"
            onClick={() => setOpen(false)}
            className="mt-1 mb-2 block cursor-pointer rounded-full bg-cta-green px-5 py-3 text-center text-sm font-bold text-primary-foreground sm:hidden"
          >
            SSC 26 রেজিস্ট্রেশন করো
          </Link>
        </nav>
      )}
    </header>
  );
}
