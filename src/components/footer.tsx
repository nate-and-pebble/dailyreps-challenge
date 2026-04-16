import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <Flame className="h-5 w-5 text-coral" />
              DAILY REPS
            </div>
            <p className="text-muted text-sm max-w-sm">
              100 days. No excuses. Join Skye Mackintosh and thousands of others
              in the ultimate fitness accountability challenge.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-muted uppercase tracking-wider">
              Challenge
            </h4>
            <div className="flex flex-col gap-2">
              <Link href="/dashboard" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <Link href="/feed" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Live Feed
              </Link>
              <Link href="/leaderboard" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Leaderboard
              </Link>
              <Link href="/progress-wall" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Progress Wall
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-muted uppercase tracking-wider">
              Info
            </h4>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/faq" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                FAQ
              </Link>
              <Link href="/profile/dailyrepsguy" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
                Skye&apos;s Profile
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Daily Reps. This is a community fitness challenge, not a medical program.
          </p>
          <p className="text-xs text-muted">
            Built with sweat by{" "}
            <a href="https://itsmenate.com" className="text-electric hover:underline" target="_blank" rel="noopener noreferrer">
              itsmenate.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
