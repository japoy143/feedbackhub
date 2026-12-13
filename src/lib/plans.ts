/**
 * Everything about our pricing plans lives in ONE place.
 * The UI, the server actions and the tests all read from here.
 */

export const PLANS = {
  free: {
    id: "free",
    name: "Free",
    priceLabel: "$0",
    maxBoards: 1,
    features: ["1 feedback board", "Unlimited posts & votes", "Public board link"],
  },
  pro: {
    id: "pro",
    name: "Pro",
    priceLabel: "$9/mo",
    maxBoards: 20,
    features: ["Up to 20 boards", "Unlimited posts & votes", "Priority Support"],
  },
} as const; // as const means readonly

export type PlanId = keyof typeof PLANS;

/** Can a user on`plan`who already owns `boardCount` boards create another one? */
export function canCreateBoard(plan: PlanId, boardCount: number) {
  return boardCount < PLANS[plan].maxBoards;
}

/**
 * Stripe subscription statuses that should unlock Pro.
 * Everything else (canceled, unpaid, incomplete_expired, ...) means Free.
 */

const PRO_STATUSES = new Set(["active", "trailing", "past due"]);

export function planFromSubscriptionStatus(status: string): PlanId {
  return PRO_STATUSES.has(status) ? "pro" : "free";
}
