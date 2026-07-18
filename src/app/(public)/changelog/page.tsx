"use client";

import Link from "next/link";
import { PhoneOutgoing, ArrowLeft } from "lucide-react";
import { CHANGELOG_ENTRIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TAG_STYLES: Record<string, string> = {
  new: "bg-emerald-500/15 text-emerald-500",
  improved: "bg-blue-500/15 text-blue-500",
  fixed: "bg-amber-500/15 text-amber-500",
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-3xl flex items-center justify-between px-6 h-16">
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

      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold text-foreground">Changelog</h1>
        <p className="mt-2 text-muted-foreground">What&apos;s new and improved in Ringcue.</p>

        <div className="mt-12 space-y-12">
          {CHANGELOG_ENTRIES.map((entry) => (
            <div key={entry.version}>
              <div className="flex items-baseline gap-3">
                <h2 className="text-xl font-bold text-foreground">{entry.version}</h2>
                <span className="text-sm text-muted-foreground">{entry.date}</span>
              </div>
              <ul className="mt-4 space-y-2">
                {entry.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={cn("mt-0.5 inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize", TAG_STYLES[item.tag] || "bg-muted text-muted-foreground")}>
                      {item.tag}
                    </span>
                    <span className="text-sm text-foreground">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
