import Link from 'next/link';
import { ArrowRight, BookOpen, Trophy, Sparkles, ShieldCheck, Clock3 } from 'lucide-react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

const steps = [
  { number: '01', title: 'Choose a chapter', description: 'Browse the approved Readathon catalogue and select a chapter challenge.' },
  { number: '02', title: 'Read on Toon Central', description: 'Open the selected chapter through the partner reading experience.' },
  { number: '03', title: 'Prove your progress', description: 'Return here and complete the chapter comprehension check.' },
  { number: '04', title: 'Earn verified rewards', description: 'Eligible completions update your XP, Shibuya Coins and Readathon standing.' },
];

export default function ReadathonPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background text-foreground">
        <section className="relative isolate overflow-hidden border-b border-border">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(126,34,206,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(220,38,38,0.18),transparent_50%)]" />
          <div className="container mx-auto grid gap-12 px-4 py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:px-8 lg:py-28">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                <Sparkles className="h-4 w-4" /> Road to Shibuya experience
              </p>
              <h1 className="max-w-3xl font-display text-5xl font-black uppercase leading-[.98] tracking-tight sm:text-7xl">
                Read. <span className="text-primary">Complete.</span><br />Level up.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
                Enter the Readathon, explore selected comics on Toon Central, pass chapter checks and compete for a place on the leaderboard.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="https://tooncentralhub.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-primary/20 transition hover:brightness-110">
                  Explore Toon Central <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/account" className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-bold transition hover:border-primary/60">
                  View my account
                </Link>
              </div>
              <p className="mt-5 text-xs text-text-muted">Reading challenges and reward settlement will appear here when the partner integration is enabled.</p>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rounded-[2rem] bg-primary/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#100b1d] p-7 shadow-2xl sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-[.25em] text-fuchsia-300">Readathon // 001</span>
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div className="my-10">
                  <div className="mb-4 h-1.5 w-16 rounded-full bg-primary" />
                  <p className="font-display text-4xl font-black uppercase leading-none text-white sm:text-5xl">Your next<br />chapter awaits.</p>
                  <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">A reading challenge built around focus, comprehension and verified progress.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <Trophy className="mb-3 h-5 w-5 text-amber-300" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/45">Leaderboard</p>
                    <p className="mt-1 text-sm font-bold text-white">Coming soon</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <ShieldCheck className="mb-3 h-5 w-5 text-emerald-300" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/45">Verification</p>
                    <p className="mt-1 text-sm font-bold text-white">Partner-verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 lg:px-8">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[.25em] text-primary">How it works</p>
              <h2 className="mt-3 font-display text-3xl font-black uppercase sm:text-4xl">Four steps. One leaderboard.</h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-bold text-text-secondary"><Clock3 className="h-4 w-4" /> Progress is saved after verification</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <article key={step.number} className="rounded-3xl border border-border/70 bg-surface/70 p-6 transition hover:-translate-y-1 hover:border-primary/50">
                <p className="font-display text-4xl font-black text-primary/70">{step.number}</p>
                <h3 className="mt-6 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-text-secondary">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20 lg:px-8">
          <div className="rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/15 via-surface to-surface p-8 sm:p-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[.22em] text-primary">Fair play comes first</p>
                <h2 className="mt-2 font-display text-2xl font-black uppercase">Rewards require verified reading.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-text-secondary">A chapter click, timer or scroll alone does not count as completion. Integrated rewards require a valid Toon Central completion signal and a passed chapter check.</p>
              </div>
              <a href="https://tooncentralhub.com/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-primary/50 px-5 py-3 text-sm font-bold transition hover:bg-primary hover:text-white">Visit Toon Central <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
