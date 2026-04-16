import {
  Flame,
  Target,
  Users,
  CheckCircle,
  Camera,
  Heart,
  ArrowLeft,
  Globe,
} from "lucide-react";
import Link from "next/link";

const rules = [
  {
    icon: CheckCircle,
    title: "Check in daily",
    description:
      "Log your workout every single day. No exceptions, no excuses. Consistency is the whole point.",
  },
  {
    icon: Camera,
    title: "Share your progress",
    description:
      "Post a photo or note with your check-in. Let the community see your journey — the good days and the hard ones.",
  },
  {
    icon: Heart,
    title: "Support the community",
    description:
      "Cheer others on. Drop encouragement. We all go further when we lift each other up.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Join the challenge",
    description:
      "Sign up and commit to 100 consecutive days of daily workouts alongside Skye and the community.",
  },
  {
    step: "02",
    title: "Work out every day",
    description:
      "Any workout counts — gym, run, yoga, bodyweight at home. The only requirement is that you show up.",
  },
  {
    step: "03",
    title: "Check in",
    description:
      "Log your daily workout with an optional photo and note. Your streak tracker updates automatically.",
  },
  {
    step: "04",
    title: "Go the distance",
    description:
      "Make it to day 100. Earn your place on the leaderboard and prove to yourself what discipline looks like.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-electric/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-4xl px-4 pt-12 pb-20">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-electric transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            About{" "}
            <span className="text-electric">The Last 100</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            One challenge. One hundred days. Zero days off. This is the fitness
            commitment that changes everything.
          </p>
        </div>
      </section>

      {/* Skye's Story */}
      <section className="mx-auto max-w-4xl px-4 pb-20">
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Flame className="h-6 w-6 text-coral" />
            <h2 className="text-2xl font-bold">The Story Behind It</h2>
          </div>

          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              <strong className="text-foreground">Skye</strong> is a fitness
              creator with over{" "}
              <strong className="text-foreground">160,000 followers on Instagram</strong>{" "}
              who has spent years helping people move better, train smarter, and
              stay consistent. But even creators with massive audiences face the
              same struggle everyone does — staying locked in, day after day,
              when motivation fades.
            </p>
            <p>
              <strong className="text-electric">The Last 100</strong> is Skye&apos;s
              final challenge:{" "}
              <strong className="text-foreground">
                100 consecutive days of daily workouts
              </strong>
              , documented publicly, with a community doing it alongside him.
              Not a program you follow. Not a subscription. A shared commitment
              to showing up every single day for 100 days straight.
            </p>
            <p>
              The idea is simple — if you can do something for 100 days in a
              row, it stops being a challenge and starts being who you are.
              Skye wanted to prove that to himself and give others the
              structure and accountability to prove it too.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Globe className="h-4 w-4" />
            <span>160K+ community on Instagram</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-4xl px-4 pb-20">
        <div className="flex items-center gap-3 mb-10">
          <Target className="h-6 w-6 text-electric" />
          <h2 className="text-2xl font-bold">How It Works</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {howItWorks.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <span className="text-sm font-mono text-electric/60 mb-2 block">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The Rules */}
      <section className="mx-auto max-w-4xl px-4 pb-24">
        <div className="flex items-center gap-3 mb-10">
          <Users className="h-6 w-6 text-coral" />
          <h2 className="text-2xl font-bold">The Rules</h2>
        </div>

        <div className="space-y-6">
          {rules.map((rule) => (
            <div
              key={rule.title}
              className="flex gap-5 rounded-xl border border-border bg-surface p-6"
            >
              <div className="shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10">
                  <rule.icon className="h-5 w-5 text-electric" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{rule.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {rule.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted mb-6 text-lg">
            Ready to commit to 100 days?
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-electric px-8 py-3 font-semibold text-black hover:opacity-90 transition-opacity"
          >
            <Flame className="h-5 w-5" />
            Join the Challenge
          </Link>
        </div>
      </section>
    </div>
  );
}
