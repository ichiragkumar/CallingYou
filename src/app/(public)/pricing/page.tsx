"use client";

import Link from "next/link";
import { PhoneOutgoing, ArrowLeft, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Perfect for getting started",
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$99",
    period: "/mo",
    description: "For growing teams",
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For regulated industries",
    cta: "Contact Sales",
    highlighted: false,
  },
];

const COMPARISON = [
  { feature: "Concurrent calls", free: "5", pro: "100", enterprise: "500+" },
  { feature: "AI agents", free: "3", pro: "50", enterprise: "Unlimited" },
  { feature: "Contacts", free: "100", pro: "10,000", enterprise: "Unlimited" },
  { feature: "Voice calls", free: true, pro: true, enterprise: true },
  { feature: "SMS campaigns", free: false, pro: true, enterprise: true },
  { feature: "Email campaigns", free: false, pro: true, enterprise: true },
  { feature: "WhatsApp campaigns", free: false, pro: true, enterprise: true },
  { feature: "Campaign management", free: false, pro: true, enterprise: true },
  { feature: "Link tracking", free: false, pro: true, enterprise: true },
  { feature: "Basic analytics", free: true, pro: true, enterprise: true },
  { feature: "Advanced analytics", free: false, pro: true, enterprise: true },
  { feature: "Audit log", free: false, pro: true, enterprise: true },
  { feature: "Team members", free: "1", pro: "10", enterprise: "Unlimited" },
  { feature: "Dedicated database", free: false, pro: false, enterprise: true },
  { feature: "Data residency control", free: false, pro: false, enterprise: true },
  { feature: "SLA guarantee", free: false, pro: false, enterprise: true },
  { feature: "Support", free: "Community", pro: "Priority", enterprise: "Dedicated" },
];

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? <Check className="h-4 w-4 text-primary mx-auto" /> : <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />;
  }
  return <span className="text-sm text-foreground">{value}</span>;
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <PhoneOutgoing className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Ring<span className="text-primary">cue</span></span>
          </Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ArrowLeft className="h-3 w-3" /> Back
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Simple, Transparent Pricing</h1>
          <p className="mt-3 text-muted-foreground">Start free, scale as you grow. No hidden fees.</p>
        </div>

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
              <Link
                href="/login"
                className={cn(
                  "mt-6 block rounded-lg px-4 py-2.5 text-center text-sm font-medium transition-colors",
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

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground text-center">Feature Comparison</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left font-medium text-muted-foreground">Feature</th>
                  <th className="py-3 px-4 text-center font-medium text-muted-foreground">Free</th>
                  <th className="py-3 px-4 text-center font-medium text-primary">Professional</th>
                  <th className="py-3 px-4 text-center font-medium text-muted-foreground">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-b border-border">
                    <td className="py-3 px-4 text-foreground">{row.feature}</td>
                    <td className="py-3 px-4 text-center"><CellValue value={row.free} /></td>
                    <td className="py-3 px-4 text-center"><CellValue value={row.pro} /></td>
                    <td className="py-3 px-4 text-center"><CellValue value={row.enterprise} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
