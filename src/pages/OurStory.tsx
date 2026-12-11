import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { storyChapters } from "@/data/content";
import storyImg from "@/assets/story-atelier.jpg";

// Copy restored from the August 2026 version of the site (story.html, commit acf6f37):
// the real Joe, Ani and Jose story. Layout follows the current design.

const VALUES = [
  { title: "Family First", body: "Run by a family, for people who feel like one while they're here." },
  { title: "Craft Over Convenience", body: "The right fit, done properly. Never the fast, forgettable one." },
  { title: "Truly Seen", body: "A great fit starts with a customer feeling genuinely looked after." },
];

const HANDOFF = [
  {
    when: "1977",
    title: "Joe & Ani build the foundation",
    body: "Decades of dressing South Florida's biggest moments: the trust, the relationships, the reputation for getting fit right.",
  },
  {
    when: "Now",
    title: "Jose carries it forward",
    body: "A new generation steps in: same obsession with fit, a sharper eye, and a brand ready to meet clients where they already are.",
  },
  {
    when: "Next",
    title: "Dressed to be remembered",
    body: "Sharper styling, an easier booking experience, and a brand that feels as current as the events it dresses, without losing an ounce of craftsmanship.",
  },
];

const PERSONALITY = [
  { title: "Warm", body: "Genuinely glad you walked in. Remembers your name and your occasion." },
  { title: "Refined", body: "Quiet, tasteful, never loud. Luxury you feel rather than one that shouts." },
  { title: "Confident", body: "Knows it's the place to be, and never has to say so twice." },
  { title: "Devoted", body: "Obsessed with the detail others skip: the last quarter-inch of a hem." },
];

const OurStory = () => (
  <>
    <Seo
      title="Our Story — Mr. Tux"
      description="Since 1977, South Florida's longest-standing tuxedo and suit rental house. Started by Joe and Ani, carried forward by their son Jose."
    />

    <div className="mx-auto max-w-3xl px-5 lg:px-8 py-14 sm:py-20">
      <p className="eyebrow">Brand story</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">The real story was never in the inventory count.</h1>
      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        Since 1977, Mr. Tux has been South Florida's longest-standing tuxedo and suit rental house: a distinction
        earned not through decades alone, but through a level of personal care that's become rare in formalwear.
      </p>
    </div>

    <img
      src={storyImg}
      alt="A tailor pinning a tuxedo sleeve"
      loading="lazy"
      width={1600}
      height={1104}
      className="h-[380px] w-full object-cover sm:h-[520px]"
    />

    <div className="mx-auto max-w-3xl px-5 lg:px-8 py-14">
      <div className="space-y-12">
        <section className="border-t border-border pt-8">
          <p className="eyebrow">Where it started</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">Joe, Ani, and a dream.</h2>
          {storyChapters.map((c) => (
            <p key={c.title} className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {c.body}
            </p>
          ))}
        </section>

        <section className="border-t border-border pt-8">
          <p className="eyebrow">Mission &amp; vision</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">Seen, sharp, and certain.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            To make every client feel the way they deserve to feel on some of the biggest days of their life.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title}>
                <h3 className="font-display text-lg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-8">
          <p className="eyebrow">The handoff</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">What's changing. What isn't.</h2>
          <div className="mt-6 space-y-6">
            {HANDOFF.map((h) => (
              <div key={h.when} className="grid gap-1 sm:grid-cols-[80px_1fr] sm:gap-6">
                <p className="eyebrow">{h.when}</p>
                <div>
                  <h3 className="font-display text-lg">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-8">
          <p className="eyebrow">Brand personality</p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl">The best-dressed in the room.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Warm enough to put a nervous first-timer at ease, refined enough to earn a discerning groom's trust, and
            confident enough to be the obvious choice.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {PERSONALITY.map((p) => (
              <div key={p.title}>
                <h3 className="font-display text-lg">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-8">
          <p className="eyebrow">In our voice</p>
          <p className="mt-4 font-display text-xl leading-snug sm:text-2xl">
            "Come in, tell us about the day. We'll take care of the rest, and we'll remember you when you're back."
          </p>
        </section>
      </div>

      <div className="mt-14 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/book"
          className="inline-flex h-12 items-center justify-center bg-ink px-8 text-xs uppercase tracking-[0.18em] text-primary-foreground"
        >
          Book an Appointment
        </Link>
        <Link
          to="/collection"
          className="inline-flex h-12 items-center justify-center border border-ink px-8 text-xs uppercase tracking-[0.18em]"
        >
          View Collection
        </Link>
      </div>
    </div>
  </>
);

export default OurStory;
