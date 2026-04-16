import Link from "next/link";
import {
  ArrowLeft,
  Flame,
  Trophy,
  CalendarCheck,
  CalendarDays,
  Camera,
} from "lucide-react";
import { getUserByUsername, getUserCheckIns } from "@/lib/mock-data";

function StreakCalendar({ checkInDates }: { checkInDates: Set<string> }) {
  const weeks = 15;
  const totalDays = weeks * 7;
  const today = new Date();
  const days: { date: string; hasCheckIn: boolean }[] = [];

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    days.push({ date: dateStr, hasCheckIn: checkInDates.has(dateStr) });
  }

  // Organize into columns (weeks), each with 7 rows (days)
  const columns: typeof days[] = [];
  for (let i = 0; i < days.length; i += 7) {
    columns.push(days.slice(i, i + 7));
  }

  const dayLabels = ["Mon", "", "Wed", "", "Fri", "", ""];

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-[3px]">
        {/* Day labels */}
        <div className="flex flex-col gap-[3px] mr-1">
          {dayLabels.map((label, i) => (
            <div
              key={i}
              className="h-[14px] w-7 text-[10px] leading-[14px] text-muted text-right pr-1"
            >
              {label}
            </div>
          ))}
        </div>
        {/* Grid */}
        {columns.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day) => (
              <div
                key={day.date}
                title={`${day.date}${day.hasCheckIn ? " — Checked in" : ""}`}
                className={`h-[14px] w-[14px] rounded-[3px] ${
                  day.hasCheckIn
                    ? "bg-electric/90"
                    : "bg-surface-light"
                }`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-muted">
        <span>Less</span>
        <div className="flex gap-[3px]">
          <div className="h-[12px] w-[12px] rounded-[2px] bg-surface-light" />
          <div className="h-[12px] w-[12px] rounded-[2px] bg-electric/30" />
          <div className="h-[12px] w-[12px] rounded-[2px] bg-electric/60" />
          <div className="h-[12px] w-[12px] rounded-[2px] bg-electric/90" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const user = getUserByUsername(username);

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">User not found</h1>
          <p className="text-muted mb-6">
            No profile exists for &ldquo;{username}&rdquo;.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-electric hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const userCheckIns = getUserCheckIns(user.id);
  const checkInDates = new Set(userCheckIns.map((ci) => ci.date));
  const photoCheckIns = userCheckIns.filter((ci) => ci.photoUrl);
  const joinDate = new Date(user.joinedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const stats = [
    {
      icon: Flame,
      label: "Current Streak",
      value: user.currentStreak,
      suffix: "days",
      color: "text-coral",
    },
    {
      icon: Trophy,
      label: "Longest Streak",
      value: user.longestStreak,
      suffix: "days",
      color: "text-electric",
    },
    {
      icon: CalendarCheck,
      label: "Total Check-ins",
      value: user.totalCheckIns,
      suffix: "",
      color: "text-electric",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-4 py-12">
        {/* Back link */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-electric transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Profile header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
          <img
            src={user.avatarUrl}
            alt={user.displayName}
            className="h-24 w-24 rounded-full border-2 border-border object-cover"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold tracking-tight">
              {user.displayName}
            </h1>
            <p className="text-muted mt-1">@{user.username}</p>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-muted justify-center sm:justify-start">
              <CalendarDays className="h-4 w-4" />
              <span>Joined {joinDate}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-surface p-5 text-center"
            >
              <stat.icon className={`h-5 w-5 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted mt-1 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Streak Calendar */}
        <div className="rounded-xl border border-border bg-surface p-6 mb-10">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-electric" />
            Streak Calendar
          </h2>
          <StreakCalendar checkInDates={checkInDates} />
        </div>

        {/* Photo Timeline */}
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Camera className="h-5 w-5 text-electric" />
            Progress Photos
          </h2>
          {photoCheckIns.length === 0 ? (
            <p className="text-muted text-sm py-8 text-center">
              No progress photos shared yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photoCheckIns.map((ci) => (
                <div
                  key={ci.id}
                  className="group relative aspect-square overflow-hidden rounded-lg border border-border"
                >
                  <img
                    src={ci.photoUrl!}
                    alt={`Check-in on ${ci.date}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs text-white/90 font-medium">
                      {new Date(ci.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    {ci.note && (
                      <p className="text-xs text-white/60 line-clamp-1 mt-0.5">
                        {ci.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
