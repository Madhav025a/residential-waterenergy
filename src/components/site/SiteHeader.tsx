import { useEffect, useState } from "react";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { LOGO_URL, NAV, SHOP_URL } from "./links";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open ? "bg-ink/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="https://waterenergy.com/" target="_blank" rel="noreferrer" aria-label="Water Energy home" className="shrink-0">
          <img src={LOGO_URL} alt="Water Energy" width={180} height={48} className="h-10 w-auto brightness-0 invert" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.label} className="group relative">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 py-6 font-display text-xs font-medium uppercase tracking-[0.2em] text-ink-foreground/85 transition-colors hover:text-ink-foreground"
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3 w-3" aria-hidden />}
                </a>
                {item.children && (
                  <ul className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 bg-card py-3 opacity-0 shadow-soft transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href} target="_blank" rel="noreferrer" className="block px-5 py-2 text-sm text-card-foreground hover:bg-secondary hover:text-primary">
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/85"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden /> Shop
          </a>
          <button
            type="button"
            className="p-2 text-ink-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="max-h-[80vh] overflow-y-auto border-t border-ink-foreground/10 px-6 pb-8 lg:hidden">
          <ul>
            {NAV.map((item) => (
              <li key={item.label} className="border-b border-ink-foreground/10 py-3">
                <a href={item.href} target="_blank" rel="noreferrer" className="font-display text-sm uppercase tracking-[0.2em] text-ink-foreground">
                  {item.label}
                </a>
                {item.children && (
                  <ul className="mt-2 space-y-2 pl-4">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href} target="_blank" rel="noreferrer" className="text-sm text-ink-foreground/70">{c.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
