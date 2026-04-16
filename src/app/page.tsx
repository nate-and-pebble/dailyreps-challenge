"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import {
  Flame,
  CheckCircle2,
  Users,
  CalendarCheck,
  ArrowRight,
  Zap,
  Trophy,
  Clock,
  Eye,
} from "lucide-react";
import Link from "next/link";
import {
  challenge,
  getChallengeDay,
  getDaysRemaining,
  users,
  todayCheckIns,
  skye,
} from "@/lib/mock-data";

function AnimatedNumber({
  target,
  duration = 1.5,
}: {
  target: number;
  duration?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        setValue(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [isInView, target, duration]);

  return (
    <span
      ref={ref}
      className="inline-block tabular-nums text-right"
      style={{ minWidth: `${target.toLocaleString().length}ch` }}
    >
      {value.toLocaleString()}
    </span>
  );
}

const recentAvatars = users.slice(0, 20);

export default function Home() {
  const day = getChallengeDay();
  const remaining = getDaysRemaining();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ===== HERO ===== */}
      <section className="gradient-bg relative min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center">
        {/* Decorative top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted"
        >
          <Flame className="h-4 w-4 text-coral streak-fire" />
          <span>The challenge that doesn&apos;t quit</span>
        </motion.div>

        {/* HUGE day counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none tabular-nums">
            <span className="text-foreground">DAY </span>
            <span className="text-electric animate-count inline-block tabular-nums">
              <AnimatedNumber target={day} duration={2} />
            </span>
            <span className="text-foreground"> OF </span>
            <span className="text-coral">100</span>
          </h1>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 w-full max-w-md"
        >
          <div className="h-2 rounded-full bg-surface-light overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${day}%` }}
              transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-electric to-coral"
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            {day}% complete &mdash; {remaining} days remaining
          </p>
        </motion.div>

        {/* Social proof stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-foreground">
              <Users className="h-5 w-5 text-electric" />
              <AnimatedNumber
                target={challenge.totalParticipants}
                duration={2}
              />
            </div>
            <span className="text-xs sm:text-sm text-muted mt-1">
              athletes
            </span>
          </div>
          <div className="h-8 w-px bg-border hidden sm:block" />
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-foreground">
              <CheckCircle2 className="h-5 w-5 text-coral" />
              <AnimatedNumber
                target={challenge.todayCheckIns}
                duration={2}
              />
            </div>
            <span className="text-xs sm:text-sm text-muted mt-1">
              checked in today
            </span>
          </div>
          <div className="h-8 w-px bg-border hidden sm:block" />
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-bold text-foreground">
              <CalendarCheck className="h-5 w-5 text-electric" />
              Day {day}
            </div>
            <span className="text-xs sm:text-sm text-muted mt-1">
              of the challenge
            </span>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-10 max-w-2xl text-base sm:text-lg text-muted leading-relaxed"
        >
          <span className="text-foreground font-semibold">
            {skye.displayName}
          </span>{" "}
          hasn&apos;t missed a single daily workout. Neither have{" "}
          <span className="text-electric font-semibold">
            {challenge.totalParticipants.toLocaleString()}
          </span>{" "}
          people doing it with him.{" "}
          <span className="text-coral font-semibold">Will you finish?</span>
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-10"
        >
          <button className="pulse-cta group relative inline-flex items-center gap-3 rounded-full bg-electric px-8 py-4 text-lg sm:text-xl font-bold text-white transition-all hover:bg-electric-dark hover:scale-105 active:scale-95">
            I&apos;M IN &mdash; START TODAY
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <Link
            href="/feed"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            <Eye className="h-4 w-4" />
            View the Community Demo
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        {/* Stacked avatars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="mt-8 flex items-center gap-3"
        >
          <div className="flex -space-x-3">
            {recentAvatars.slice(0, 6).map((user) => (
              <img
                key={user.id}
                src={user.avatarUrl}
                alt={user.displayName}
                className="h-8 w-8 rounded-full border-2 border-background bg-surface"
              />
            ))}
          </div>
          <span className="text-sm text-muted">
            +{challenge.totalParticipants.toLocaleString()} already in
          </span>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center gap-1 text-muted"
          >
            <span className="text-xs uppercase tracking-widest">
              How it works
            </span>
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="relative px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              How It Works
            </h2>
            <p className="mt-4 text-muted text-base sm:text-lg max-w-xl mx-auto">
              100 days. One workout a day. No excuses. Here&apos;s how you join
              the movement.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                color: "text-electric",
                bg: "bg-electric/10",
                step: "01",
                title: "Join",
                desc: "Sign up and commit to the 100-day challenge. No equipment required, no gym membership needed. Just you and your word.",
              },
              {
                icon: CheckCircle2,
                color: "text-coral",
                bg: "bg-coral/10",
                step: "02",
                title: "Check In Daily",
                desc: "Complete any workout and check in. Post a photo, drop a note, or just tap the button. The community sees you showing up.",
              },
              {
                icon: Trophy,
                color: "text-electric",
                bg: "bg-electric/10",
                step: "03",
                title: "Finish Together",
                desc: "Cross the finish line on Day 100 with thousands of others. Earn your streak, build the habit, change your life.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group relative rounded-2xl border border-border bg-surface p-8 transition-all hover:border-electric/30 hover:bg-surface-light"
              >
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <item.icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <span className="absolute top-6 right-6 text-sm font-mono text-muted/50">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIVE SOCIAL PROOF ===== */}
      <section className="relative py-24 sm:py-32 overflow-hidden border-t border-b border-border">
        <div className="mx-auto max-w-4xl px-4 text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              People Are Showing Up
            </h2>
            <p className="mt-4 text-muted text-base sm:text-lg">
              Real check-ins from real athletes. Updated live.
            </p>
          </motion.div>
        </div>

        {/* Scrolling avatar rows */}
        <div className="flex flex-col gap-4">
          {[0, 1].map((row) => (
            <div key={row} className="relative flex overflow-hidden">
              <motion.div
                animate={{ x: row === 0 ? [0, -1200] : [-1200, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: row === 0 ? 30 : 35,
                  ease: "linear",
                }}
                className="flex shrink-0 gap-4"
              >
                {[...recentAvatars, ...recentAvatars].map((user, i) => {
                  const checkIn = todayCheckIns.find(
                    (ci) => ci.userId === user.id
                  );
                  return (
                    <div
                      key={`${row}-${user.id}-${i}`}
                      className="flex shrink-0 items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 min-w-[260px]"
                    >
                      <img
                        src={user.avatarUrl}
                        alt={user.displayName}
                        className="h-10 w-10 rounded-full bg-surface-light"
                      />
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-semibold text-foreground truncate">
                          {user.displayName}
                        </span>
                        <span className="text-xs text-muted truncate">
                          {checkIn?.note || `Day ${day} - checked in`}
                        </span>
                      </div>
                      <Flame className="ml-auto h-4 w-4 shrink-0 text-coral streak-fire" />
                    </div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="gradient-bg relative px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-4 py-2 text-sm text-coral font-semibold">
              <Clock className="h-4 w-4" />
              Only {remaining} days left to join
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
              The clock is ticking.
              <br />
              <span className="text-electric">Are you in?</span>
            </h2>

            <p className="mt-6 text-muted text-base sm:text-lg max-w-lg mx-auto leading-relaxed">
              Every day you wait is a day you can&apos;t get back. Join{" "}
              {challenge.totalParticipants.toLocaleString()} athletes who
              already made the commitment. The only requirement is showing up.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="pulse-cta group inline-flex items-center gap-3 rounded-full bg-electric px-8 py-4 text-lg sm:text-xl font-bold text-white transition-all hover:bg-electric-dark hover:scale-105 active:scale-95">
                I&apos;M IN &mdash; START TODAY
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <p className="mt-6 text-xs text-muted">
              Free to join. No credit card required. Just commitment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <span className="font-semibold text-foreground">
            Daily Reps &mdash; The Last 100
          </span>
          <span>
            Founded by {skye.displayName}. Day {day} of 100.
          </span>
        </div>
      </footer>
    </div>
  );
}
