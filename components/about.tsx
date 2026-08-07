import Image from "next/image"
import { Check } from "lucide-react"

const features = [
  "Finest traditional Juju Dhai crafted with pride",
  "No preservatives, no additives — 100% natural",
  "Clay pots fired by local Bhaktapur potters",
  "Available for ceremonies, pujas, and bulk orders",
]

const stats = [
  { value: "30+", label: "Years of tradition" },
  { value: "100%", label: "Buffalo milk" },
  { value: "100+", label: "Daily customers" },
  { value: "Clay", label: "Hand-thrown pots" },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="relative order-last md:order-first">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-border/60 shadow-lg">
            <Image
              src="/images/about-pots.png"
              alt="Rows of handmade terracotta clay pots filled with fresh Juju Dhau in a Bhaktapur workshop"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Our story
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            A Newari tradition, alive since generations.
          </h2>
          <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Welcome to Shyam Juju Dhai! We take immense pride in crafting the
              finest traditional Juju Dhai (King Yogurt). Prepared in natural
              clay pots (maato ko katora) using time-honored traditional methods,
              our curd delivers an unmatched thick texture and delightful taste
              loved by every family.
            </p>
            <p>
              Each batch is set in hand-thrown clay pots that absorb excess
              moisture and impart a subtle earthy flavour you won&apos;t find
              anywhere else. Juju Dhau is more than food &mdash; it&apos;s a
              compulsory part of every Newari celebration, wedding, and festival.
            </p>
          </div>

          <ul className="mt-10 grid gap-4 border-t border-border/60 pt-8 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm leading-snug text-foreground">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:py-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="font-serif text-4xl font-semibold text-primary sm:text-5xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm leading-snug text-muted-foreground">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
