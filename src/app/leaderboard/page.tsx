"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Trophy, Users, CalendarCheck, TrendingUp } from "lucide-react";
import { leaderboard, challenge } from "@/lib/mock-data";
import type { User } from "@/types";

type SortKey = "streak" | "checkins" | "longest";

const TABS: { key: SortKey; label: string; icon: typeof Flame }[] = [
  { key: "streak", label: "By Streak", icon: Flame },
  { key: "checkins", label: "By Check-ins", icon: CalendarCheck },
  { key: "longest", label: "By Longest Streak", icon: TrendingUp },
];

function getSortedUsers(users: User[], key: SortKey): User[] {
  return [...users].sort((a, b) => {
    switch (key) {
      case "streak":
        return b.currentStreak - a.currentStreak;
      case "checkins":
        return b.totalCheckIns - a.totalCheckIns;
      case "longest":
        return b.longestStreak - a.longestStreak;
    }
  });
}

function getStatValue(user: User, key: SortKey): number {
  switch (key) {
    case "streak":
      return user.currentStreak;
    case "checkins":
      return user.totalCheckIns;
    case "longest":
      return user.longestStreak;
  }
}

function getStatLabel(key: SortKey): string {
  switch (key) {
    case "streak":
      return "day streak";
    case "checkins":
      return "check-ins";
    case "longest":
      return "day best";
  }
}

const PODIUM_ACCENTS = [
  {
    border: "border-yellow-400",
    bg: "bg-yellow-400/10",
    text: "text-yellow-400",
    glow: "shadow-[0_0_30px_rgba(250,204,21,0.3)]",
    ring: "ring-yellow-400/50",
    medal: "bg-yellow-400",
  },
  {
    border: "border-zinc-400",
    bg: "bg-zinc-400/10",
    text: "text-zinc-400",
    glow: "",
    ring: "ring-zinc-400/50",
    medal: "bg-zinc-400",
  },
  {
    border: "border-amber-600",
    bg: "bg-amber-600/10",
    text: "text-amber-600",
    glow: "",
    ring: "ring-amber-600/50",
    medal: "bg-amber-600",
  },
];

function PodiumCard({
  user,
  rank,
  sortKey,
}: {
  user: User;
  rank: number;
  sortKey: SortKey;
}) {
  const accent = PODIUM_ACCENTS[rank - 1];
  const isFirst = rank === 1;
  const value = getStatValue(user, sortKey);
  const label = getStatLabel(sortKey);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1, duration: 0.4 }}
      className={isFirst ? "col-span-2 sm:col-span-1 order-first sm:order-none" : ""}
    >
      <Link href={`/profile/${user.username}`}>
        <div
          className={`relative rounded-2xl border ${accent.border} ${accent.bg} p-5 sm:p-6 text-center transition-all duration-200 hover:scale-[1.02] ${
            isFirst ? `${accent.glow} ring-1 ${accent.ring}` : ""
          }`}
        >
          {/* Rank badge */}
          <div
            className={`absolute -top-3 left-1/2 -translate-x-1/2 ${accent.medal} text-black font-bold text-sm w-7 h-7 rounded-full flex items-center justify-center`}
          >
            {rank}
          </div>

          {/* Avatar */}
          <div className={`mx-auto mt-2 mb-3 ${isFirst ? "w-20 h-20" : "w-16 h-16"} rounded-full overflow-hidden ring-2 ${accent.ring}`}>
            <img
              src={user.avatarUrl}
              alt={user.displayName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Name */}
          <h3 className={`font-semibold ${isFirst ? "text-lg" : "text-base"} text-foreground truncate`}>
            {user.displayName}
          </h3>
          <p className="text-muted text-sm truncate">@{user.username}</p>

          {/* Stat */}
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {sortKey === "streak" && user.currentStreak > 0 && (
              <span className="text-lg">🔥</span>
            )}
            <span className={`text-2xl font-bold ${accent.text}`}>
              {value}
            </span>
          </div>
          <p className="text-muted text-xs mt-0.5">{label}</p>

          {isFirst && (
            <div className="mt-3">
              <Trophy className="w-5 h-5 text-yellow-400 mx-auto" />
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

function LeaderboardRow({
  user,
  rank,
  sortKey,
}: {
  user: User;
  rank: number;
  sortKey: SortKey;
}) {
  const value = getStatValue(user, sortKey);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(rank * 0.03, 0.5), duration: 0.3 }}
    >
      <Link href={`/profile/${user.username}`}>
        <div className="flex items-center gap-3 sm:gap-4 px-4 py-3 rounded-xl bg-surface hover:bg-surface-light border border-border/50 transition-colors duration-150">
          {/* Rank */}
          <span className="text-muted font-mono text-sm w-8 text-right shrink-0">
            #{rank}
          </span>

          {/* Avatar */}
          <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-1 ring-border">
            <img
              src={user.avatarUrl}
              alt={user.displayName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Name */}
          <div className="flex-1 min-w-0">
            <p className="text-foreground font-medium text-sm truncate">
              {user.displayName}
            </p>
            <p className="text-muted text-xs truncate">@{user.username}</p>
          </div>

          {/* Stat */}
          <div className="flex items-center gap-1.5 shrink-0">
            {sortKey === "streak" && user.currentStreak > 0 && (
              <span className="text-sm">🔥</span>
            )}
            <span className="text-electric font-bold text-lg tabular-nums">
              {value}
            </span>
            <span className="text-muted text-xs hidden sm:inline">
              {getStatLabel(sortKey)}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function LeaderboardPage() {
  const [sortKey, setSortKey] = useState<SortKey>("streak");

  const sorted = useMemo(() => getSortedUsers(leaderboard, sortKey), [sortKey]);
  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            Leaderboard
          </h1>
          <div className="flex items-center gap-2 mt-2 text-muted">
            <Users className="w-4 h-4" />
            <span className="text-sm">
              {challenge.totalParticipants.toLocaleString()} participants
            </span>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {TABS.map((tab) => {
            const active = sortKey === tab.key;
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setSortKey(tab.key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  active
                    ? "bg-electric text-black"
                    : "bg-surface text-muted hover:text-foreground border border-border"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Podium — Top 3 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
          {/* Order: 2nd, 1st, 3rd on desktop; 1st spans full width on mobile */}
          {top3[1] && (
            <PodiumCard user={top3[1]} rank={2} sortKey={sortKey} />
          )}
          {top3[0] && (
            <PodiumCard user={top3[0]} rank={1} sortKey={sortKey} />
          )}
          {top3[2] && (
            <PodiumCard user={top3[2]} rank={3} sortKey={sortKey} />
          )}
        </div>

        {/* Remaining List */}
        <div className="flex flex-col gap-2">
          {rest.map((user, i) => (
            <LeaderboardRow
              key={user.id}
              user={user}
              rank={i + 4}
              sortKey={sortKey}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
