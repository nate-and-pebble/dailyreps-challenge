'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  CalendarDays,
  Users,
  CheckCircle2,
  ArrowRight,
  Dumbbell,
  Newspaper,
  Trophy,
  LayoutGrid,
} from 'lucide-react';
import {
  challenge,
  getChallengeDay,
  skyePost,
  skye,
} from '@/lib/mock-data';

const MOCK_STREAK = 47;

export default function DashboardPage() {
  const [checkedIn, setCheckedIn] = useState(false);
  const challengeDay = getChallengeDay();

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8 max-w-2xl mx-auto space-y-6">
      {/* Greeting */}
      <motion.section
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-muted text-sm uppercase tracking-widest mb-1">
          Day {challengeDay} of 100
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
          Good morning, athlete
        </h1>
        <div className="flex items-center gap-2 mt-2">
          <Flame className="h-5 w-5 text-coral streak-fire" />
          <span className="text-lg font-semibold text-foreground">
            {MOCK_STREAK}-day streak
          </span>
        </div>
      </motion.section>

      {/* Check-in Card */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-xl bg-surface border border-border p-6"
      >
        <AnimatePresence mode="wait">
          {!checkedIn ? (
            <motion.div
              key="prompt"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <Dumbbell className="h-10 w-10 text-muted" />
              <h2 className="text-xl font-semibold text-foreground">
                Did you do your reps today?
              </h2>
              <p className="text-muted text-sm max-w-xs">
                Show up. Check in. Keep the streak alive.
              </p>
              <button
                onClick={() => setCheckedIn(true)}
                className="mt-2 w-full sm:w-auto px-10 py-4 rounded-xl bg-coral text-white text-lg font-bold tracking-wide hover:bg-coral-dark transition-colors pulse-cta cursor-pointer"
              >
                CHECK IN
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.1 }}
              >
                <CheckCircle2 className="h-14 w-14 text-electric" />
              </motion.div>
              <h2 className="text-xl font-semibold text-foreground">
                You're checked in!
              </h2>
              <p className="text-muted text-sm">
                Day {challengeDay} locked. {MOCK_STREAK + 1}-day streak and counting.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* Skye's Daily Post */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-xl bg-surface border border-border p-6 space-y-4"
      >
        <div className="flex items-center gap-3">
          <img
            src={skye.avatarUrl}
            alt={skye.displayName}
            className="h-10 w-10 rounded-full bg-surface-light"
          />
          <div>
            <p className="text-sm font-semibold text-foreground">
              {skye.displayName}
            </p>
            <p className="text-xs text-muted">@{skye.username}</p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-electric">{skyePost.title}</h3>
        <p className="text-foreground/80 text-sm leading-relaxed">
          {skyePost.body}
        </p>

        {skyePost.workoutSuggestion && (
          <div className="rounded-lg bg-surface-light border border-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <Dumbbell className="h-4 w-4 text-coral" />
              <span className="text-xs font-semibold uppercase tracking-wider text-coral">
                Workout of the Day
              </span>
            </div>
            <p className="text-sm text-foreground leading-relaxed">
              {skyePost.workoutSuggestion}
            </p>
          </div>
        )}
      </motion.section>

      {/* Stats Row */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-3 gap-3"
      >
        <StatCard
          icon={<Flame className="h-5 w-5 text-coral" />}
          value={MOCK_STREAK}
          label="Your Streak"
          delay={0.35}
        />
        <StatCard
          icon={<CalendarDays className="h-5 w-5 text-electric" />}
          value={challengeDay}
          label="Challenge Day"
          delay={0.4}
        />
        <StatCard
          icon={<Users className="h-5 w-5 text-electric" />}
          value={challenge.todayCheckIns}
          label="Check-ins Today"
          delay={0.45}
        />
      </motion.section>

      {/* Quick Links */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="space-y-3"
      >
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Quick Links
        </h3>
        <div className="space-y-2">
          <QuickLink
            href="/feed"
            icon={<Newspaper className="h-5 w-5" />}
            label="Feed"
            description="See what the community is up to"
          />
          <QuickLink
            href="/leaderboard"
            icon={<Trophy className="h-5 w-5" />}
            label="Leaderboard"
            description="Top streaks and check-in leaders"
          />
          <QuickLink
            href="/progress"
            icon={<LayoutGrid className="h-5 w-5" />}
            label="Progress Wall"
            description="Your journey at a glance"
          />
        </div>
      </motion.section>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  delay,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-xl bg-surface border border-border p-4 flex flex-col items-center gap-1 text-center"
    >
      {icon}
      <span className="text-2xl font-bold text-foreground animate-count">
        {value.toLocaleString()}
      </span>
      <span className="text-xs text-muted">{label}</span>
    </motion.div>
  );
}

function QuickLink({
  href,
  icon,
  label,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  description: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-4 rounded-xl bg-surface border border-border p-4 hover:bg-surface-light transition-colors group"
    >
      <div className="text-electric">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted truncate">{description}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-muted group-hover:text-electric transition-colors" />
    </a>
  );
}
