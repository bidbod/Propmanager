import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Building2, Receipt, Users, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 h-16 flex items-center justify-between border-b bg-background sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center">P</div>
          Propcloud
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/sign-in">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link href="/sign-up">
            <Button>Get Started</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="py-24 px-6 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6">
            The control center for modern property managers.
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Manage your entire portfolio from a single dashboard. Automated rent collection, AI receipt scanning, maintenance tracking, and tenant communication.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg" className="text-base h-12 px-8">Start your free trial</Button>
            </Link>
            <Button size="lg" variant="outline" className="text-base h-12 px-8" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>View Demo</Button>
          </div>
        </section>

        <section id="features" className="py-20 bg-muted/30 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Portfolio Overview", icon: Building2, desc: "See vacancy rates, incoming applications, and key metrics at a glance." },
                { title: "AI Receipt Scanning", icon: Receipt, desc: "Snap a photo of a hardware store receipt and we'll categorize and log the expense." },
                { title: "Tenant Portals", icon: Users, desc: "Give tenants a dedicated app to pay rent, submit requests, and view leases." },
                { title: "Maintenance", icon: Wrench, desc: "Track work orders from submission to completion with vendor management." },
              ].map((feature, i) => (
                <div key={i} className="bg-background p-6 rounded-xl border shadow-sm">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-muted-foreground">Start for free, upgrade when you need more power.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Free", price: "$0", desc: "For landlords with a few properties.", features: ["3 properties", "20 AI receipt scans/mo", "Maintenance tracking", "Tenant portal"] },
              { name: "Pro", price: "$29", desc: "For professional property managers.", features: ["Unlimited properties", "Unlimited AI receipt scans", "E-signing leases", "Custom reporting"], popular: true },
              { name: "Business", price: "$79", desc: "For property management teams.", features: ["Everything in Pro", "Multiple team members", "Custom branding", "Advanced analytics"] },
            ].map((tier, i) => (
              <div key={i} className={`rounded-2xl p-8 border ${tier.popular ? 'border-primary shadow-md relative' : 'bg-background shadow-sm'}`}>
                {tier.popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">MOST POPULAR</div>}
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">{tier.desc}</p>
                <Link href="/sign-up">
                  <Button className="w-full mb-8" variant={tier.popular ? "default" : "outline"}>Get Started</Button>
                </Link>
                <ul className="space-y-3">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-8 border-t px-6 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Propcloud. All rights reserved.</p>
      </footer>
    </div>
  );
}