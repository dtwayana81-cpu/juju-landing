"use client"

import { useState } from "react"
import { MapPin, Mail, Phone, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const details = [
  {
    icon: MapPin,
    label: "Visit us",
    value: "Dattatreya Square, Bhaktapur 44800, Nepal",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+977 9861609700",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "dtwayana81@gmail.com",
  },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border/60 bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground/70">
            Contact us
          </span>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Bring the king of yogurt to your table
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-primary-foreground/80">
            Placing a bulk order, opening a stall, or just want to say hello?
            Send us a note and we&apos;ll get back to you within a day.
          </p>

          <ul className="mt-10 space-y-6">
            {details.map((item) => (
              <li key={item.label} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-primary-foreground/60">
                    {item.label}
                  </p>
                  <p className="mt-1 text-primary-foreground">{item.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-xl sm:p-8">
          {submitted ? (
            <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Check className="size-7" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">
                Dhanyabad!
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Thank you for reaching out. Our team will be in touch with you
                very soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" placeholder="Sita Shrestha" />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>
              <Field id="subject" label="Subject" placeholder="Bulk order enquiry" />
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us what you need..."
                  className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-full">
                Send message
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
}: {
  id: string
  label: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  )
}
