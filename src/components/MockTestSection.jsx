import React from 'react';
import { ArrowRight } from 'lucide-react';

// Example numbers only. They add up: 60 questions, +4 for a correct answer, -1 for a wrong one.
const sample = { score: 157, maxScore: 240, rank: 12, students: 180, correct: 42, wrong: 11, skipped: 7 };

const counts = [
  { label: 'Correct', value: sample.correct, bar: 'bg-[#043e3a]' },
  { label: 'Wrong', value: sample.wrong, bar: 'bg-gold' },
  { label: 'Skipped', value: sample.skipped, bar: 'bg-[#043e3a]/20' },
];

const steps = [
  { title: 'Create your account', text: 'Sign up on the mock tests page.' },
  { title: 'Take the test', text: 'Answer online, with the clock running.' },
  { title: 'See your result', text: 'Check your score and your rank.' },
];

const RING = 2 * Math.PI * 52;

const MockTestSection = () => (
  <section id="mock-tests" aria-labelledby="mock-tests-heading" className="bg-secondary/50 py-16 lg:py-20 scroll-mt-20">
    <div className="container mx-auto px-4">
      <div className="mock-band rounded-[2rem] bg-[#043e3a] text-white px-5 py-10 sm:p-10 lg:p-14 shadow-2xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-gold-light">Mock Tests</p>
            <h2 id="mock-tests-heading" className="text-4xl sm:text-5xl font-black tracking-tight uppercase mt-3 text-balance">
              Know where you stand before exam day.
            </h2>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
              Take a timed mock test online, see your score and rank, and find out what to work on next.
            </p>
            <a
              href="/mock-tests.html"
              className="mt-8 inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-gold text-gold-foreground font-bold uppercase tracking-widest whitespace-nowrap text-sm transition-all duration-300 hover:bg-gold-light hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#043e3a]"
            >
              Start a mock test <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <figure className="w-full max-w-md mx-auto lg:mr-0 rounded-[1.75rem] bg-card text-foreground p-5 sm:p-8 shadow-2xl">
            <figcaption className="font-display font-bold text-lg">Result</figcaption>

            <div className="mt-6 flex items-center gap-4 sm:gap-6">
              <div className="relative h-32 w-32 shrink-0">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-[#043e3a]/10" />
                  <circle
                    cx="60" cy="60" r="52" fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-[#043e3a]"
                    strokeDasharray={RING}
                    strokeDashoffset={RING * (1 - sample.score / sample.maxScore)}
                  />
                </svg>
                <p className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                  <span className="sr-only">Score </span>
                  <span className="font-display font-black text-3xl leading-none">{sample.score}</span>
                  <span className="mt-1 text-xs text-muted-foreground">out of {sample.maxScore}</span>
                </p>
              </div>
              <p className="tabular-nums">
                <span className="block text-sm text-muted-foreground">Rank</span>
                <span className="block font-display font-black text-4xl leading-tight">{sample.rank}</span>
                <span className="block text-sm text-muted-foreground">of {sample.students} students</span>
              </p>
            </div>

            <div className="mt-7 flex h-2.5 gap-1 overflow-hidden rounded-full" aria-hidden="true">
              {counts.map((c) => <span key={c.label} className={c.bar} style={{ flexGrow: c.value }} />)}
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3">
              {counts.map((c) => (
                <div key={c.label} className="flex flex-col-reverse">
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${c.bar}`} aria-hidden="true" />{c.label}
                  </dt>
                  <dd className="font-display font-bold text-2xl tabular-nums">{c.value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>

        <ol className="mt-12 lg:mt-14 grid gap-8 sm:grid-cols-3 border-t border-white/20 pt-10">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="w-5 shrink-0 font-display font-black text-3xl leading-none text-gold-light" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="font-display font-bold text-lg">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default MockTestSection;
