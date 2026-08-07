export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col leading-none">
          <span className="font-serif text-lg font-semibold text-primary">
            Shyam Juju Dhau
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
            The King of Yogurt · Bhaktapur
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Shyam Juju Dhau. Made with tradition
          in Nepal.
        </p>
      </div>
    </footer>
  )
}
