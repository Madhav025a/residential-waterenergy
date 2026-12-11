import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Download, Droplets, Leaf, ShieldCheck, Sparkles, Sun, Wind, Feather } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PRODUCT_IMAGE_ALT_URL, PRODUCT_IMAGE_URL, STORM_DELUXE_URL } from "@/components/site/links";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroVideo from "@/assets/videos/hero-residential-optimized.mp4.asset.json";
import residence from "@/assets/residence.jpg";
import laundryRoomAsset from "@/assets/laundry-room-washer-dryer-storm.png.asset.json";
const laundryRoom = laundryRoomAsset.url;
import laundryRoomV2Asset from "@/assets/laundry-room-storm-v2.jpg.asset.json";
const laundryRoomV2 = laundryRoomV2Asset.url;
import bed from "@/assets/luxury-bed.jpg";
import towels from "@/assets/white-towels.jpg";
import folding from "@/assets/folding-linens.jpg";

const TITLE = "Storm Deluxe Residential Ozone Laundry | Water Energy";
const DESC =
  "A new standard in luxury laundry. Storm Deluxe brings ozone laundry technology home for fresher, brighter, softer linens with fewer chemicals.";

export const Route = createFileRoute("/residential")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: PRODUCT_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: PRODUCT_IMAGE_URL },
    ],
  }),
  component: ResidentialPage,
});

const btnPrimary =
  "inline-flex items-center justify-center gap-3 bg-primary px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground transition-all hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const btnGhost =
  "inline-flex items-center justify-center gap-3 border border-ink-foreground/60 px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink-foreground transition-all hover:bg-ink-foreground hover:text-ink";

const BENEFITS = [
  { icon: Wind, title: "Fresher", text: "Enjoy sun-drenched freshness by destroying all the odors that traditional washing can leave behind" },
  { icon: Sun, title: "Brighter", text: "Restore whiteness and brightness to your sheets and towels without using those questionable optical brighteners (nano-particles that reflect UV light)" },
  { icon: Sparkles, title: "Cleaner", text: "Ozone saturated water supercharges cleaning, deodorizing, and sanitizing" },
  { icon: ShieldCheck, title: "Safer", text: "Stop using bleach, fabric softener, and almost all detergent and eliminate chemical residues that can cause skin irritations, disrupt your endocrine system, and create cancerous vapors.\u00a0 Ozone destroys allergens so you get fully hypoallergenic linen" },
  { icon: Feather, title: "Softer", text: "\u00a0Ozone eliminates harsh chemicals and their scratchy residues, and it removes hard water deposits from your towels to make them softer and fluffier over time" },
  { icon: Leaf, title: "Greener", text: "Huge reduction in environmental impact!\u00a0 Cut carbon footprint immensely; greatly reduce plastic waste; drastically reduce impact to surface water supplies from wastewater discharge; huge improvement to indoor air quality; greatly extend linen life" },
];

const STEPS = [
  { n: "01", title: "Water Meets Ozone", text: "The Storm Deluxe combines ozone and water to create a powerful elixir", img: laundryRoomV2 },
  { n: "02", title: "Ozone-Enhanced Washing", text: "Dissolved ozone in the water can now be applied directly to the job at hand to remove dirt, oils, and stains, and to destroy odors, and any living pathogens\u00a0\u00a0", img: towels },
  { n: "03", title: "Magically Fresh Laundry", text: "Experience brilliant-looking linen, Heavenly soft sheets and towels, and sun-fresh laundry right out of the dryer", img: bed },
];

// Sourced from the Storm Deluxe product page on waterenergy.com.
const SPECS: [string, string][] = [
  ["Model", "GLS² Storm Deluxe"],
  ["Electrical", "100–240 VAC; 50/60Hz"],
  ["Water Pressure", "20 – 90 PSI"],
  ["Water Flow", "4.5 Liters Per Minute"],
  ["Water Temperature", "32° to 95° F"],
  ["Dissolved Ozone", "0.6 – 1.5 mg/L (ppm)"],
  ["Energy Consumption", "25 watts"],
  ["Dimensions", "14.4” x 10.9” x 3.5” (366 x 277 x 89 mm)"],
  ["Net Weight", "4.2 lbs (1.9 kg)"],
  ["Certifications", "CE RoHS · Factory ISO 9001:2015"],
];

const FEATURES = [
  "Works with all residential washers, including HE models",
  "Digital readout with leak detection indicator",
  "Automatic operation",
  "No maintenance required",
  "Installs in 30 minutes or less by most people",
  "Permanent magnet softens water",
];

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "What is ozone laundry?",
    a: "An ozone laundry system combines ozone — sometimes called supercharged oxygen — with the cold water going to your washer. This ozone can then be applied directly to cleaning, brightening, sanitizing, and deodorizing every last piece of your laundry.",
  },
  {
    q: "How does the Storm Deluxe work?",
    a: "The Storm Deluxe connects to the cold water supply for your washer and does its magic totally automatically, with no maintenance required. It delivers cold water with dissolved ozone to the washer where the ozone does the rest. It has an LED readout that shows what it's doing while it's running.",
  },
  {
    q: "Can I use the Storm Deluxe with my existing washing machine?",
    a: "Yes. The GLS² Storm Deluxe is designed to work with all residential washers.",
  },
  {
    q: "Is the Storm Deluxe compatible with high-efficiency (HE) washers?",
    a: "Yes! The Storm Deluxe is designed to work with all HE washers that are designed to use less water than conventional top-loading washers.",
  },
  {
    q: "Does ozone replace traditional laundry detergent?",
    a: "Not entirely. Water Energy recommends that you reduce your detergent use by 70% to 80% compared to what you were using before the Storm Deluxe, and totally eliminating chlorine bleach and fabric softeners which you will no longer need.",
  },
  {
    q: "How does ozone help destroy odors?",
    a: "Ozone destroys odor molecules at the molecular level, permanently altering them and destroying their odor-causing nature; ozone also kills bacteria and mold spores which prevents them from growing and causing wet laundry to sour, and prevents moldy odors in towels longer than what you're accustomed to.",
  },
  {
    q: "Does the Storm Deluxe require maintenance?",
    a: "No. The Storm Deluxe is maintenance-free! It requires no ongoing maintenance, other than to keep it clean and dry.",
  },
  {
    q: "How difficult is the installation?",
    a: (
      <>
        Most people can install the unit in 30 minutes or less. See full details and installation instructions in the Owner's Manual –{" "}
        <a href="/downloads/Storm_Deluxe_Owners_Manual.pdf" download className="font-medium text-primary underline underline-offset-4">
          Download the Owner's Manual
        </a>
        <br />
        <br />
        Installation tips can be found here:{" "}
        <a href="https://waterenergy.com/installation-tips/" target="_blank" rel="noreferrer" className="font-medium text-primary underline underline-offset-4">
          waterenergy.com/installation-tips
        </a>
      </>
    ),
  },
];

function ResidentialPage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={heroVideo.url}
            poster={residence}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          />
          <div className="absolute inset-0 bg-hero-scrim" />
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-28">
            <h1
              id="hero-title"
              className="animate-rise mt-6 max-w-4xl text-4xl font-light leading-[1.05] tracking-tight text-ink-foreground [animation-delay:150ms] sm:text-6xl lg:text-7xl"
            >
              A New Standard in <span className="font-semibold">Luxury Laundry</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/85 [animation-delay:300ms] sm:text-lg">
              Experience the power of ozone laundry technology with a Storm Deluxe
              Enjoy Fresher, Brighter, Cleaner, Safer, Softer, Greener linen while significantly reducing your reliance on traditional laundry chemicals
            </p>
            <div className="animate-rise mt-10 flex flex-col gap-4 [animation-delay:450ms] sm:flex-row">
              <a href={STORM_DELUXE_URL} target="_blank" rel="noreferrer" className={btnPrimary}>
                Shop Storm Deluxe <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href="#discover" className={btnGhost}>Discover the Storm</a>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section id="discover" aria-labelledby="intro-title" className="scroll-mt-20 py-24 lg:py-36">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
            <div className="relative">
              <div className="absolute -inset-6 -z-10 bg-secondary" />
              <img
                src={PRODUCT_IMAGE_URL}
                alt="Storm Deluxe residential ozone laundry unit"
                width={800}
                height={800}
                loading="lazy"
                className="mx-auto aspect-square w-full max-w-lg object-contain"
              />
            </div>
            <div>
              <p className="eyebrow text-primary">Meet the Storm Deluxe</p>
              <h2 id="intro-title" className="mt-5 text-3xl font-light leading-tight sm:text-5xl">
                The Power of Ozone. <span className="font-semibold">The Luxury of a Better Clean</span>
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>Meet the Storm Deluxe, a premium residential ozone laundry system designed to transform the way you care for your laundry.</p>
                <p>By combining ozone with the wash water, the Storm Deluxe transforms your washer into a very powerful cleaning, deodorizing, and sanitizing machine</p>
                <p>The Storm Deluxe works with virtually every washing machine, including High Efficiency front loading washers</p>
              </div>
              <a href={STORM_DELUXE_URL} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-10`}>
                Explore Storm Deluxe <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section aria-labelledby="benefits-title" className="bg-secondary py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="eyebrow text-center text-primary">Residential Benefits</p>
            <h2 id="benefits-title" className="mx-auto mt-5 max-w-3xl text-center text-3xl font-light sm:text-5xl">
              Everything Your Laundry <span className="font-semibold">Should Feel Like</span>
            </h2>
            <ul className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="group bg-card p-10 transition-colors hover:bg-background">
                  <Icon className="h-8 w-8 text-accent transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.25} aria-hidden />
                  <h3 className="mt-8 font-display text-lg font-semibold uppercase tracking-[0.25em]">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section aria-labelledby="how-title" className="py-24 lg:py-36">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow text-primary">How It Works</p>
                <h2 id="how-title" className="mt-5 max-w-2xl text-3xl font-light sm:text-5xl">
                  A Powerful Clean <span className="font-semibold">Begins With Water</span>
                </h2>
              </div>
              <Droplets className="hidden h-12 w-12 text-primary lg:block" strokeWidth={1} aria-hidden />
            </div>
            <ol className="mt-16 grid gap-10 md:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <div className="overflow-hidden">
                    <img src={s.img} alt="" width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
                  </div>
                  <p className="mt-6 font-display text-sm font-semibold tracking-[0.3em] text-primary">STEP {s.n}</p>
                  <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* LIFESTYLE */}
        <section aria-labelledby="life-title" className="bg-ink">
          <div className="relative h-[80vh] min-h-[520px] overflow-hidden">
            <img src={bed} alt="Luxury bed dressed in brilliant-white sheets" width={1600} height={1072} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-side-scrim" />
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 lg:px-10">
              <div className="max-w-lg">
                <h2 id="life-title" className="text-3xl font-light leading-tight text-ink-foreground sm:text-5xl">
                  Bring the Joy of True <span className="font-semibold">Cleanliness Home</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-ink-foreground/85">
                  From the sheets you sleep in to the towels you reach for every day, your family deserves to enjoy a luxury you never realized was so easy to deliver
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3">
            <img src={towels} alt="Fluffy white bath towels" width={1200} height={1504} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <img src={folding} alt="Freshly folded white sheets and clothing" width={1200} height={1504} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <img src={laundryRoomV2} alt="Premium residential laundry room with washer, dryer, and Storm Deluxe unit" width={1428} height={940} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
        </section>

        {/* SPOTLIGHT */}
        <section aria-labelledby="spot-title" className="py-24 lg:py-36">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="eyebrow text-center text-primary">Product Spotlight</p>
            <h2 id="spot-title" className="mt-5 text-center text-3xl font-light sm:text-5xl">
              Meet Your New <span className="font-semibold">Laundry Essential</span>
            </h2>
            <p className="mt-4 text-center font-display text-lg uppercase tracking-[0.25em] text-primary">
              Green Laundry System<sup>2</sup>
            </p>
            <div className="mt-16 grid gap-12 bg-card p-8 shadow-soft lg:grid-cols-2 lg:p-14">
              <div className="flex items-center justify-center bg-secondary p-8">
                <img src={PRODUCT_IMAGE_ALT_URL} alt="GLS² Storm Deluxe ozone laundry system" width={800} height={800} loading="lazy" className="w-full max-w-md object-contain" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold sm:text-3xl">GLS² Storm Deluxe</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-muted-foreground">PREMIUM RESIDENTIAL OZONE LAUNDRY</p>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  A premium, commercial-grade, all-in-one ozone laundry system engineered for home use.  Far better results and a significantly reduced environmental impact.
                </p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {FEATURES.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <dl className="mt-10 divide-y divide-border border-y border-border text-sm">
                  {SPECS.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 py-3">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a href={STORM_DELUXE_URL} target="_blank" rel="noreferrer" className={btnPrimary}>
                    Shop Storm Deluxe <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                  <a href="/downloads/Storm_Deluxe_Owners_Manual.pdf" download="Storm_Deluxe_Owners_Manual.pdf" className="inline-flex items-center justify-center gap-3 border border-primary px-8 py-4 font-display text-xs font-semibold uppercase tracking-[0.25em] text-primary transition-all hover:bg-primary hover:text-primary-foreground">
                    Download Owner's Manual <Download className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="bg-secondary py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_2fr] lg:px-10">
            <div>
              <p className="eyebrow text-primary">FAQ</p>
              <h2 id="faq-title" className="mt-5 text-3xl font-light sm:text-4xl">
                  Frequently Asked <span className="font-semibold">Questions</span>
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map((f, i) => (
                <AccordionItem key={f.q} value={`q${i}`} className="border-border">
                  <AccordionTrigger className="py-6 text-left font-display text-base font-medium hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* FINAL CTA */}
        <section aria-labelledby="cta-title" className="relative flex min-h-[70vh] items-center overflow-hidden bg-ink">
          <img src={towels} alt="" width={1200} height={1504} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
            <h2 id="cta-title" className="text-3xl font-light leading-tight text-ink-foreground sm:text-5xl">
              Experience the Difference of <span className="font-semibold">Storm Deluxe</span>
            </h2>
            <p className="mt-6 text-lg text-ink-foreground/85">
              Discover a smarter, fresher, and more sustainable approach to residential laundry.
            </p>
            <a href={STORM_DELUXE_URL} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-10`}>
              Shop Storm Deluxe <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
