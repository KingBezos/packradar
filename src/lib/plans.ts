/** Global anti-flood cap: each user receives at most 10 alert reminders per 24h across all subscriptions combined. */
export const MAX_DAILY_ALERTS_PER_USER = 10;

export type Plan = "free" | "premium";

export const PLAN_LIMITS: Record<
  string,
  {
    maxAlerts: number;
    maxDailyDeliveries: number;
    maxLeadMinutes: number;
    channels: string[];
    ads: boolean;
    historyDays: number;
  }
> = {
  free: {
    maxAlerts: 10,
    maxDailyDeliveries: MAX_DAILY_ALERTS_PER_USER,
    maxLeadMinutes: 60,
    channels: ["email", "push", "discord", "inapp"],
    ads: true,
    historyDays: 90,
  },
  premium: {
    maxAlerts: 50,
    maxDailyDeliveries: MAX_DAILY_ALERTS_PER_USER,
    maxLeadMinutes: 60,
    channels: ["email", "push", "discord", "inapp"],
    ads: false,
    historyDays: 365,
  },
};

export function effectivePlan(u?: { plan?: string | null; planExpiresAt?: Date | null } | null): Plan {
  if (u?.plan === "premium") return "premium";
  return "free";
}
