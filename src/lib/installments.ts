export const INSTALLMENT_MIN_EGP = 4000;
export const INSTALLMENT_DAYS = 30;

export type InstallmentPlan = {
  parts: 1 | 2;
  first: number;
  second: number;
};

export function installmentPlan(priceEgp: number): InstallmentPlan {
  if (priceEgp < INSTALLMENT_MIN_EGP) {
    return { parts: 1, first: priceEgp, second: 0 };
  }
  const second = Math.floor(priceEgp / 2);
  return { parts: 2, first: priceEgp - second, second };
}

/** First lesson position that stays locked until the second installment is confirmed. */
export function firstLockedPosition(total: number): number {
  if (total <= 1) {
    return total + 1;
  }
  const locked = Math.max(1, Math.ceil(total * 0.2));
  return Math.max(1, total - locked) + 1;
}

export function lessonNeedsSecondInstallment(position: number, total: number): boolean {
  return position >= firstLockedPosition(total);
}
