"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, ChevronDown } from "lucide-react";
import { recentCheckIns, todayCheckIns } from "@/lib/mock-data";

function timeAgo(dateString: string): string {
  const now = new Date();
  const then = new Date(dateString);
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const PAGE_SIZE = 10;

export default function FeedPage() {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const displayedCheckIns = recentCheckIns.slice(0, visible);
  const hasMore = visible < recentCheckIns.length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-surface/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight">Live Feed</h1>
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
          </div>
          <span className="rounded-full bg-surface-light px-3 py-1 text-sm font-medium text-muted">
            {todayCheckIns.length} checked in today
          </span>
        </div>
      </header>

      {/* Feed */}
      <main className="mx-auto max-w-lg px-4 py-6">
        <div className="flex flex-col gap-4">
          {displayedCheckIns.map((checkIn, i) => (
            <motion.div
              key={checkIn.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i < PAGE_SIZE ? i * 0.04 : 0 }}
            >
              <Link
                href={`/profile/${checkIn.user.username}`}
                className="block rounded-2xl border border-border bg-surface p-4 transition-colors hover:bg-surface-light"
              >
                {/* Card header: avatar, name, streak, time */}
                <div className="flex items-center gap-3">
                  <img
                    src={checkIn.user.avatarUrl}
                    alt={checkIn.user.displayName}
                    className="h-10 w-10 rounded-full bg-surface-light"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-semibold text-foreground">
                        {checkIn.user.displayName}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 rounded-full bg-coral/10 px-2 py-0.5 text-xs font-medium text-coral">
                        <Flame className="h-3 w-3" />
                        {checkIn.user.currentStreak}
                      </span>
                    </div>
                    <p className="text-xs text-muted">{timeAgo(checkIn.createdAt)}</p>
                  </div>
                </div>

                {/* Note */}
                {checkIn.note && (
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                    {checkIn.note}
                  </p>
                )}

                {/* Photo */}
                {checkIn.photoUrl && (
                  <img
                    src={checkIn.photoUrl}
                    alt="Check-in photo"
                    className="mt-3 w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Load more */}
        {hasMore && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-2.5 text-sm font-medium text-electric transition-colors hover:bg-surface-light"
            >
              Load more
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}

        {!hasMore && displayedCheckIns.length > 0 && (
          <p className="mt-6 text-center text-sm text-muted">
            You&apos;re all caught up.
          </p>
        )}
      </main>
    </div>
  );
}
