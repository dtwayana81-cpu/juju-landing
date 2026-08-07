import Image from "next/image"
import { Button } from "@/components/ui/button"
import { whatsappOrderLink } from "@/lib/whatsapp"

const products = [
  {
    name: "Classic Juju Dhau",
    description:
      "The original royal curd. Thick, creamy, gently sweet and set in a single-serve clay pot.",
    price: "Rs. 120",
    image: "/images/product-classic.png",
    badge: "Best seller",
  },
  {
    name: "Saffron & Pistachio",
    description:
      "Infused with Kashmiri saffron and topped with slivers of pistachio for a festive touch.",
    price: "Rs. 180",
    image: "/images/product-saffron.png",
    badge: null,
  },
  {
    name: "Honey & Nut",
    description:
      "Drizzled with wild honey and finished with roasted almonds and walnuts. A wholesome treat.",
    price: "Rs. 160",
    image: "/images/product-honey.png",
    badge: null,
  },
]

export function Products() {
  return (
    <section id="products" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Our products
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Every pot, a small ceremony
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Choose your favorite. Each one is poured, set, and delivered in its
            own handmade terracotta pot.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-shadow hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-serif text-lg font-semibold text-primary">
                    {product.price}
                  </span>
                  <Button
                    render={
                      <a
                        href={whatsappOrderLink(
                          `Namaste! I'd like to order ${product.name} from Shyam Juju Dhau.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    nativeButton={false}
                    size="sm"
                    variant="secondary"
                    className="rounded-full"
                  >
                    Order
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
