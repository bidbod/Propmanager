import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Building2, Receipt, Users, Wrench, ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";

const STATS = [
  { value: "12,000+", label: "Properties managed" },
  { value: "$2.4B+", label: "Rent collected" },
  { value: "98.7%", label: "Uptime" },
  { value: "4.9/5", label: "Customer rating" },
];

const FEATURES = [
  {
    icon: Building2,
    title: "Portfolio Overview",
    desc: "Live vacancy rates, expiring leases, pending applications, and cash flow — all in one place.",
    color: "from-blue-500 to-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Receipt,
    title: "AI Receipt Scanning",
    desc: "Snap a photo and our AI categorizes the expense instantly. Year-end tax exports in one click.",
    color: "from-violet-500 to-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: Users,
    title: "Tenant Portals",
    desc: "Give tenants a dedicated app to pay rent online, submit requests, and sign leases digitally.",
    color: "from-emerald-500 to-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    desc: "Track work orders from open to resolved. Attach photos, assign vendors, and close the loop.",
    color: "from-amber-500 to-amber-600",
    bg: "bg-amber-50",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar */}
      <header className="px-6 h-16 flex items-center justify-between border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-2.5 font-bold text-xl">
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-sm">P</div>
          <span className="text-foreground">Propcloud</span>
        </div>
        <nav className="flex items-center gap-6">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block">Features</a>
          <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block">Pricing</a>
          <Link href="/sign-in">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link href="/sign-up">
            <Button size="sm" className="gap-1.5">Get Started <ArrowRight className="w-3.5 h-3.5" /></Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.25),transparent)]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgMHYyaC0ydi0yaDJ6bTIgMGgydjJoLTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />

          <div className="relative py-28 px-6 text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 text-blue-200 text-xs font-medium px-3 py-1.5 rounded-full border border-white/10 mb-8 backdrop-blur-sm">
              <Zap className="w-3 h-3" />
              Now with AI receipt scanning
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]">
              The control center for<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">modern property managers.</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Manage your entire portfolio from one dashboard. Automated rent collection, AI expense tracking, maintenance workflows, and tenant communication.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/sign-up">
                <Button size="lg" className="h-12 px-8 text-base bg-white text-slate-900 hover:bg-blue-50 shadow-lg font-semibold gap-2">
                  Start free — no card needed <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base border-white/20 text-white bg-white/10 hover:bg-white/15 backdrop-blur-sm"
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              >
                See features
              </Button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4">
              {STATS.map((stat, i) => (
                <div key={i} className={`py-6 px-8 text-center ${i < STATS.length - 1 ? "border-r border-white/10" : ""}`}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-blue-200/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 px-6 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <TrendingUp className="w-3 h-3" />
                Built for efficiency
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Everything you need to scale</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">One platform replaces five spreadsheets, three apps, and a filing cabinet.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} text-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-base mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="py-16 px-6 border-y bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium text-muted-foreground mb-8 uppercase tracking-wider">Trusted by property managers across the country</p>
            <div className="flex flex-wrap items-center justify-center gap-10 text-slate-300 font-bold text-xl tracking-tight">
              {["Apex Realty", "Midtown PM", "BlueSky Homes", "Harbor Group", "Summit Properties"].map(name => (
                <span key={name} className="text-slate-400">{name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 px-6 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <Shield className="w-3 h-3" />
                Simple pricing
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Start free, grow with confidence</h2>
              <p className="text-muted-foreground">No setup fees, no hidden costs. Cancel any time.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Free",
                  price: "$0",
                  desc: "For landlords with a few properties.",
                  features: ["3 properties", "20 AI receipt scans/mo", "Maintenance tracking", "Tenant portal"],
                  cta: "Get started free",
                  variant: "outline" as const,
                },
                {
                  name: "Pro",
                  price: "$29",
                  desc: "For professional property managers.",
                  features: ["Unlimited properties", "Unlimited AI scans", "E-signing leases", "Custom reporting"],
                  popular: true,
                  cta: "Start Pro trial",
                  variant: "default" as const,
                },
                {
                  name: "Business",
                  price: "$79",
                  desc: "For property management teams.",
                  features: ["Everything in Pro", "Multiple team members", "Custom branding", "Advanced analytics"],
                  cta: "Contact sales",
                  variant: "outline" as const,
                },
              ].map((tier, i) => (
                <div
                  key={i}
                  className={`rounded-2xl p-8 border relative flex flex-col ${
                    tier.popular
                      ? "border-primary bg-white shadow-xl shadow-blue-100 ring-1 ring-primary/20"
                      : "border-slate-200 bg-white shadow-sm"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-base font-bold mb-1">{tier.name}</h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-4xl font-extrabold">{tier.price}</span>
                      <span className="text-muted-foreground text-sm">/month</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{tier.desc}</p>
                  </div>
                  <Link href="/sign-up" className="mb-6">
                    <Button className="w-full" variant={tier.variant} size="sm">{tier.cta}</Button>
                  </Link>
                  <ul className="space-y-2.5 mt-auto">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-foreground/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to simplify your portfolio?</h2>
            <p className="text-muted-foreground mb-8 text-lg">Join thousands of property managers who switched from spreadsheets to Propcloud.</p>
            <Link href="/sign-up">
              <Button size="lg" className="h-12 px-10 text-base gap-2 shadow-lg">
                Get started for free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t px-6 bg-slate-900 text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 font-semibold text-white">
            <div className="w-6 h-6 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">P</div>
            Propcloud
          </div>
          <p>&copy; {new Date().getFullYear()} Propcloud. All rights reserved.</p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-slate-200 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-200 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-200 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
