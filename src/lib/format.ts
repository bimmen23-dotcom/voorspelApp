const fullDateFormat = new Intl.DateTimeFormat("nl-NL", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

const shortDateFormat = new Intl.DateTimeFormat("nl-NL", {
  day: "numeric",
  month: "short",
});

export function formatKickoff(isoDate: string) {
  return fullDateFormat.format(new Date(isoDate));
}

export function formatShortDate(isoDate: string) {
  return shortDateFormat.format(new Date(isoDate));
}

export function formatCredits(amount: number) {
  return new Intl.NumberFormat("nl-NL").format(amount);
}

export function formatMultiplier(multiplier: number) {
  return `${multiplier.toFixed(1)}x`;
}
