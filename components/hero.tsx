import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-12 md:grid-cols-2 md:gap-8 md:pb-24 md:pt-20">
        <div className="max-w-xl">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            The King of Yogurt
          </span>
          <h1 className="mt-6 text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Juju Dhau, set slowly in clay.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Made fresh every morning from pure Bhaktapur buffalo milk. Set
            naturally in clay pots that give the curd its earthy flavour.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              render={<a href="#products" />}
              nativeButton={false}
              size="lg"
              className="rounded-full px-8"
            >
              Explore our pots
            </Button>
            <Button
              render={<a href="#about" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="rounded-full border-primary/30 bg-transparent px-8 text-primary hover:bg-primary/5"
            >
              Our story
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-6 -top-6 hidden size-32 rounded-full bg-accent/40 blur-2xl md:block" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border/60 shadow-xl shadow-primary/10">
            <Image
              src="/images/hero-juju-dhau.png"
              alt="Creamy Juju Dhau sweet yogurt in a traditional terracotta clay pot"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 rounded-2xl border border-border/60 bg-card px-5 py-3 shadow-lg md:left-auto md:right-6">
            <p className="font-serif text-2xl font-semibold text-primary">100%</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Clay-set, natural
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
