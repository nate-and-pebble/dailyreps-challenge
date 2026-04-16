import { User, CheckIn, SkyePost, Challenge } from "@/types";

// Challenge started Jan 6, 2026 — 100 days ends April 16, 2026
export const challenge: Challenge = {
  id: "ch-001",
  name: "The Last 100",
  startDate: "2026-01-06",
  endDate: "2026-04-16",
  totalParticipants: 2847,
  todayCheckIns: 1463,
};

export function getChallengeDay(): number {
  const start = new Date(challenge.startDate);
  const now = new Date();
  const diff = Math.floor(
    (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.min(Math.max(diff + 1, 1), 100);
}

export function getDaysRemaining(): number {
  return 100 - getChallengeDay();
}

const AVATAR_STYLES = [
  "adventurer",
  "avataaars",
  "bottts",
  "micah",
  "miniavs",
  "personas",
];

function avatar(seed: string): string {
  const style =
    AVATAR_STYLES[Math.abs(hashCode(seed)) % AVATAR_STYLES.length];
  return `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed)}`;
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash;
}

export const skye: User = {
  id: "u-skye",
  displayName: "Skye Mackintosh",
  username: "dailyrepsguy",
  avatarUrl: avatar("skye-mackintosh"),
  joinedAt: "2026-01-06",
  currentStreak: getChallengeDay(),
  longestStreak: getChallengeDay(),
  totalCheckIns: getChallengeDay(),
  lastCheckInDate: new Date().toISOString().split("T")[0],
};

const NAMES = [
  "Marcus Rivera",
  "Jenna Holloway",
  "Darius Okonkwo",
  "Tessa Kim",
  "Jake Morrison",
  "Aaliyah Foster",
  "Brennan Cruz",
  "Sienna Watts",
  "Liam Patel",
  "Chloe Nakamura",
  "Tyson Brooks",
  "Maren Lindqvist",
  "Kai Henderson",
  "Priya Sharma",
  "Nolan Fletcher",
  "Zara Adebayo",
  "Remy Dubois",
  "Isla MacGregor",
  "Andre Washington",
  "Freya Johansson",
  "Diego Ramirez",
  "Harper Sinclair",
  "Ezra Donovan",
  "Layla Petrova",
  "Callum Wright",
  "Nina Castillo",
  "Owen Fitzgerald",
  "Amara Osei",
  "Declan Murphy",
  "Yuna Takahashi",
];

function makeUsername(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "");
}

export const users: User[] = [skye, ...NAMES.map((name, i) => {
  const dayJoined = Math.floor(Math.random() * 20) + 1;
  const streak = Math.max(getChallengeDay() - dayJoined - Math.floor(Math.random() * 8), 1);
  return {
    id: `u-${i + 1}`,
    displayName: name,
    username: makeUsername(name),
    avatarUrl: avatar(name),
    joinedAt: `2026-01-${String(dayJoined + 5).padStart(2, "0")}`,
    currentStreak: streak,
    longestStreak: streak + Math.floor(Math.random() * 5),
    totalCheckIns: streak + Math.floor(Math.random() * 10),
    lastCheckInDate: new Date().toISOString().split("T")[0],
  };
})];

const CHECK_IN_NOTES = [
  "Crushed it today! 💪",
  "Early morning grind. No excuses.",
  "Hardest session yet but I showed up.",
  "Quick 20 min HIIT — still counts!",
  "Legs are DONE. See you tomorrow.",
  "Brought my partner along today!",
  "Day started rough but the workout fixed me.",
  "PR on deadlifts! Let's go!",
  "Just a walk today, but I moved.",
  "Accountability > motivation every time.",
  "Sweating at 5am hits different.",
  "Back-to-back days of feeling unstoppable.",
  "This challenge is changing my life.",
  "Shoutout to everyone still showing up!",
  "Rest day workout = yoga + stretch.",
  null,
  null,
  null,
];

const UNSPLASH_PHOTOS = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=400&h=400&fit=crop",
  null,
  null,
  null,
  null,
];

export const checkIns: CheckIn[] = users.flatMap((user) => {
  const entries: CheckIn[] = [];
  const days = Math.min(user.totalCheckIns, getChallengeDay());
  for (let d = 0; d < days; d++) {
    const date = new Date("2026-01-06");
    date.setDate(date.getDate() + getChallengeDay() - days + d);
    entries.push({
      id: `ci-${user.id}-${d}`,
      userId: user.id,
      user,
      date: date.toISOString().split("T")[0],
      photoUrl: UNSPLASH_PHOTOS[Math.abs(hashCode(user.id + d.toString())) % UNSPLASH_PHOTOS.length],
      note: CHECK_IN_NOTES[Math.abs(hashCode(user.id + d.toString() + "n")) % CHECK_IN_NOTES.length],
      createdAt: new Date(date.getTime() + Math.random() * 86400000).toISOString(),
    });
  }
  return entries;
});

export const todayCheckIns = checkIns.filter(
  (ci) => ci.date === new Date().toISOString().split("T")[0]
);

export const recentCheckIns = checkIns
  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  .slice(0, 50);

export const leaderboard = [...users].sort(
  (a, b) => b.currentStreak - a.currentStreak
);

export const skyePost: SkyePost = {
  id: "sp-today",
  date: new Date().toISOString().split("T")[0],
  title: `Day ${getChallengeDay()} — No Ceiling`,
  body: "We're in the final stretch. The people still here aren't just working out — they're proving something to themselves. Today's challenge: do something that scares you. Add weight. Add time. Add a rep. You came here to grow. Act like it.",
  workoutSuggestion:
    "Full Body Burner: 4 rounds — 15 push-ups, 20 squats, 10 burpees, 30s plank. Rest 60s between rounds.",
};

export function getUserByUsername(username: string): User | undefined {
  return users.find((u) => u.username === username);
}

export function getUserCheckIns(userId: string): CheckIn[] {
  return checkIns
    .filter((ci) => ci.userId === userId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
