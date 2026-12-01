// Greeting unlocks for everyone at the same moment: 12 Dec 2026, 23:59 Samara time.
export const GREETING_AT = new Date("2026-12-12T23:59:00+04:00").getTime();

export function timeLeft(now: number, target = GREETING_AT) {
  const ms = Math.max(0, target - now);
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}
