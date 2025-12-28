import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart2, Globe, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BarChart2 className="h-5 w-5" />
            </div>
            <span>SimilarWeb<span className="text-primary">Clone</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Solutions</a>
            <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#" className="hover:text-foreground transition-colors">Resources</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">Log in</Button>
            <Button size="sm">Get Started</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-48">
          {/* Background Effects */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-1/2 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

          <div className="container mx-auto flex flex-col items-center px-4 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8">
              <Zap className="mr-2 h-3.5 w-3.5" />
              <span>New: AI-Powered Competitor Analysis</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              Analyze any website's traffic and performance
            </h1>

            <p className="max-w-2xl text-lg text-muted-foreground mb-12 leading-relaxed">
              Get comprehensive insights into any website's traffic sources, audience geography, and competitor landscape. No credit card required.
            </p>

            <SearchBar className="mb-12 w-full max-w-2xl" />

            <div className="flex flex-wrap justify-center gap-8 text-muted-foreground/50 grayscale opacity-70">
              {/* Mock Logos */}
              <div className="flex items-center gap-2 font-semibold text-xl"><Globe className="h-6 w-6" /> Google</div>
              <div className="flex items-center gap-2 font-semibold text-xl"><Globe className="h-6 w-6" /> Amazon</div>
              <div className="flex items-center gap-2 font-semibold text-xl"><Globe className="h-6 w-6" /> Microsoft</div>
              <div className="flex items-center gap-2 font-semibold text-xl"><Globe className="h-6 w-6" /> Spotify</div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-24">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border bg-card p-8 shadow-lg transition-all hover:border-primary/50 hover:shadow-primary/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
                <BarChart2 className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Traffic Analytics</h3>
              <p className="text-muted-foreground">
                See total visits, bounce rate, and session duration to understand user engagement.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-8 shadow-lg transition-all hover:border-purple-500/50 hover:shadow-purple-500/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Global Reach</h3>
              <p className="text-muted-foreground">
                Discover where your visitors are coming from with detailed geographic breakdowns.
              </p>
            </div>
            <div className="rounded-2xl border bg-card p-8 shadow-lg transition-all hover:border-pink-500/50 hover:shadow-pink-500/10">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-pink-500/10 text-pink-500">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">Competitor Intel</h3>
              <p className="text-muted-foreground">
                Identify top competitors and benchmark your performance against industry leaders.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-background py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 SimilarWeb Clone. Built for demo purposes.</p>
        </div>
      </footer>
    </div>
  )
}
