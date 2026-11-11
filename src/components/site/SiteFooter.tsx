import { FOOTER_LINKS, LOGO_URL } from "./links";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4 lg:px-10">
        <div>
          <img src={LOGO_URL} alt="Water Energy" width={180} height={48} loading="lazy" className="h-10 w-auto brightness-0 invert" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-foreground/65">
            GLS² Green Laundry System² — ozone laundry technology for premium residential and light commercial laundry.
          </p>
        </div>
        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <h3 className="eyebrow text-ink-foreground/50">{title}</h3>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="text-sm text-ink-foreground/80 transition-colors hover:text-primary">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-6 text-xs text-ink-foreground/50 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Water Energy. All rights reserved.</p>
          <a href="https://waterenergy.com/privacy" target="_blank" rel="noreferrer" className="hover:text-ink-foreground">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
