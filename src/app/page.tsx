"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PhoneOutgoing,
  Upload,
  Settings,
  Phone,
  BarChart3,
  Shield,
  TrendingUp,
  Building2,
  FileText,
  Database,
  Calendar,
  UtensilsCrossed,
  Ticket,
  ArrowRight,
  Check,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const USE_CASES = [
  {
    id: "event",
    label: "Events",
    icon: <Calendar className="h-5 w-5" />,
    title: "Events & Conferences",
    description: "Confirm attendance, share logistics, manage RSVPs — all through AI-powered calls.",
    features: ["Attendance confirmation", "Parking & directions", "Session reminders", "VIP coordination"],
  },
  {
    id: "delivery",
    label: "Delivery",
    icon: <UtensilsCrossed className="h-5 w-5" />,
    title: "Food Delivery",
    description: "Proactively notify customers about delays and offer resolution before they complain.",
    features: ["Delay notifications", "Refund or wait flow", "Real-time order triggers", "Customer satisfaction"],
  },
  {
    id: "banking",
    label: "Banking",
    icon: <Building2 className="h-5 w-5" />,
    title: "Banking & Finance",
    description: "Fraud verification, identity checks, and card activation with enterprise-grade isolation.",
    features: ["Fraud verification", "Identity confirmation", "Card activation", "Compliance-first design"],
  },
  {
    id: "ticketing",
    label: "Ticketing",
    icon: <Ticket className="h-5 w-5" />,
    title: "Ticketing Platforms",
    description: "Event reminders, directions, and upgrade offers that drive incremental revenue.",
    features: ["Event reminders", "Directions & logistics", "Upgrade offers", "Purchase intent capture"],
  },
];

const FEATURES = [
  { icon: <Shield className="h-6 w-6" />, title: "Data isolation by design", description: "Every business's data is walled off, enforced at the database level — not just app logic." },
  { icon: <TrendingUp className="h-6 w-6" />, title: "Scales with you", description: "5 calls or 50,000 — same platform, same reliability. Per-org concurrency controls keep it fair." },
  { icon: <Building2 className="h-6 w-6" />, title: "Built for your industry", description: "Pre-built flows for events, delivery, banking, and ticketing — or build your own from scratch." },
  { icon: <FileText className="h-6 w-6" />, title: "Full conversation transcripts", description: "Every call transcribed in real time. Searchable, exportable, and audit-ready." },
  { icon: <BarChart3 className="h-6 w-6" />, title: "Answer-rate tracking", description: "Know exactly who picked up, who didn't, and why. Outcome breakdowns per agent and campaign." },
  { icon: <Database className="h-6 w-6" />, title: "Bring your own database", description: "Store outcomes in our platform or push straight into yours via webhook or direct DB connection." },
];

const PLANS = [
  { name: "Free", price: "$0", period: "/mo", description: "Get started with AI outreach", features: ["5 concurrent calls", "3 AI agents", "100 contacts", "Voice channel", "Basic analytics", "Community support"], cta: "Start Free", highlighted: false },
  { name: "Professional", price: "$99", period: "/mo", description: "Scale your outreach operations", features: ["100 concurrent calls", "50 AI agents", "10,000 contacts", "All channels (Voice, SMS, Email, WhatsApp)", "Advanced analytics", "Campaign management", "Link tracking", "Priority support"], cta: "Start Free Trial", highlighted: true },
  { name: "Enterprise", price: "Custom", period: "", description: "For regulated industries & high volume", features: ["500+ concurrent calls", "Unlimited agents", "Unlimited contacts", "Dedicated database (Neon branch)", "SOC 2 compliance", "Audit log & data residency", "SLA guarantee", "Dedicated account manager"], cta: "Contact Sales", highlighted: false },
];

export default function LandingPage() {
  const [activeUseCase, setActiveUseCase] = useState("event");
  const [mobileNav, setMobileNav] = useState(false);
  const { theme, setTheme } = useTheme();
  const currentUseCase = USE_CASES.find((u) => u.id === activeUseCase) || USE_CASES[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <PhoneOutgoing className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Ring<span className="text-primary">cue</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/changelog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Changelog</Link>
            <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="text-muted-foreground hover:text-foreground p-1">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sign In</Link>
            <Link href="/login" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Get Started
            </Link>
          </div>
          <button className="md:hidden text-foreground" onClick={() => setMobileNav(!mobileNav)}>
            {mobileNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {mobileNav && (
          <div className="md:hidden border-t border-border p-4 space-y-3 bg-background">
            <Link href="/pricing" className="block text-sm text-muted-foreground" onClick={() => setMobileNav(false)}>Pricing</Link>
            <Link href="/changelog" className="block text-sm text-muted-foreground" onClick={() => setMobileNav(false)}>Changelog</Link>
            <Link href="/login" className="block text-sm text-muted-foreground" onClick={() => setMobileNav(false)}>Sign In</Link>
            <Link href="/login" className="block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground text-center" onClick={() => setMobileNav(false)}>Get Started</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-24 pb-20 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
          <span className="text-foreground">Your customers, called</span>
          <br />
          <span className="text-primary">before they have to ask.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          AI agents that proactively call your customers — confirmations, verifications, updates — at the scale of your business, not your call center.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/login" className="rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            Start Free
          </Link>
          <a href="#how-it-works" className="rounded-lg border border-border px-6 py-3 text-base font-medium text-foreground hover:bg-secondary transition-colors">
            How It Works
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-border bg-secondary/30 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-foreground">How It Works</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Four steps from customer data to actionable outcomes</p>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Upload className="h-8 w-8" />, step: "1", title: "Connect", desc: "Plug in your customer data via API or CSV upload." },
              { icon: <Settings className="h-8 w-8" />, step: "2", title: "Configure", desc: "Pick a vertical template or write your own script." },
              { icon: <Phone className="h-8 w-8" />, step: "3", title: "Call", desc: "AI agents place calls, at whatever volume you need." },
              { icon: <BarChart3 className="h-8 w-8" />, step: "4", title: "Track", desc: "Every outcome, transcript, and click flows back to your dashboard." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">{s.icon}</div>
                <span className="mt-4 block text-xs font-medium uppercase tracking-wider text-primary">Step {s.step}</span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-foreground">Built For Your Industry</h2>
          <div className="mt-8 flex justify-center gap-2 flex-wrap">
            {USE_CASES.map((uc) => (
              <button
                key={uc.id}
                onClick={() => setActiveUseCase(uc.id)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  activeUseCase === uc.id ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/80"
                )}
              >
                {uc.icon} {uc.label}
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-border bg-card p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-foreground">{currentUseCase.title}</h3>
                <p className="mt-3 text-muted-foreground">{currentUseCase.description}</p>
                <ul className="mt-6 space-y-3">
                  {currentUseCase.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className="h-4 w-4 text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-center rounded-xl bg-muted/50 p-8">
                <div className="text-center">
                  <div className="mx-auto h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                    {currentUseCase.icon}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">Pre-built templates ready to deploy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-foreground">Everything You Need</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6">
                <div className="text-primary">{f.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="py-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-foreground">Simple, Transparent Pricing</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">Start free, scale as you grow. No hidden fees.</p>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "rounded-xl border p-8 flex flex-col",
                  plan.highlighted ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border bg-card"
                )}
              >
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                <ul className="mt-6 flex-1 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={cn(
                    "mt-8 block rounded-lg px-4 py-2.5 text-center text-sm font-medium transition-colors",
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border border-border text-foreground hover:bg-secondary"
                  )}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Request */}
      <section className="py-20 border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground">See It In Action</h2>
          <p className="mt-3 text-muted-foreground">Tell us what you're building — we'll show you how Ringcue fits.</p>
          <div className="mt-8 rounded-xl border border-border bg-card p-6">
            <div className="space-y-4">
              <input type="email" placeholder="you@company.com" className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              <textarea placeholder="What's your use case? How many customers do you need to reach?" rows={3} className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              <button className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Request a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground">Ready to start calling?</h2>
          <p className="mt-3 text-muted-foreground">Set up your first AI agent in under 5 minutes.</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/login" className="rounded-lg bg-primary px-8 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-2">
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                  <PhoneOutgoing className="h-3 w-3 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">Ringcue</span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">AI-powered proactive outreach at any scale.</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Product</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="/changelog" className="hover:text-foreground transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Platform</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/login" className="hover:text-foreground transition-colors">Sign In</Link></li>
                <li><Link href="/dashboard/onboarding" className="hover:text-foreground transition-colors">Get Started</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Legal</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li><span className="cursor-default">Privacy Policy</span></li>
                <li><span className="cursor-default">Terms of Service</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Ringcue. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
