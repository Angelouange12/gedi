import Link from "next/link";
import {
  Archive,
  FileSearch,
  History,
  ScanLine,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppLogo } from "@/components/layout/app-logo";

const features = [
  { icon: ShieldCheck, title: "Secure by design", text: "Organisation isolation, roles and server-side permission checks." },
  { icon: FileSearch, title: "Find documents fast", text: "Metadata, categories and full-text search." },
  { icon: ScanLine, title: "Digitise paper", text: "Scanning and OCR with human confirmation." },
  { icon: History, title: "Full traceability", text: "Version history, audit logs and SHA-256 integrity checks." },
  { icon: Trash2, title: "Controlled lifecycle", text: "Trash, restoration, retention and legal holds." },
  { icon: Archive, title: "Physical archives", text: "Link documents to boxes and shelves with QR codes." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <AppLogo />
          <Button asChild variant="secondary" size="sm">
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-14">
          <p className="text-sm font-medium uppercase tracking-widest text-sidebar-primary">
            Gestion Électronique des Documents Intelligente
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Manage the full lifecycle of your organisation&apos;s documents.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-sidebar-foreground/80">
            Upload, classify, store, search, preserve and govern documents in one
            secure, multi-organisation platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90">
              <Link href="/login">Sign in to GEDI</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="/signup">Create an account</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 className="text-xl font-semibold">What GEDI is built for</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-xl border bg-card p-5">
              <feature.icon className="size-5 text-primary" aria-hidden />
              <h3 className="mt-3 font-medium">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{feature.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-xs text-muted-foreground">
          GEDI is under active development. Modules are released phase by phase.
        </p>
      </main>
    </div>
  );
}
