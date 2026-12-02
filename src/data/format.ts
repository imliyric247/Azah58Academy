const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function money(cents: number): string {
  const neg = cents < 0;
  const dollars = Math.round(Math.abs(cents) / 100);
  const body = dollars.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${neg ? "-" : ""}$${body}`;
}

export function signedMoney(cents: number): string {
  if (cents > 0) return `+${money(cents)}`;
  if (cents < 0) return money(cents);
  return money(0);
}

export function pct(rate: number | null, withSign = false): string {
  if (rate == null || !Number.isFinite(rate)) return "—";
  const value = rate * 100;
  const sign = withSign && value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

export function prettyDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function monthName(iso: string, withYear: boolean): string {
  const [y, m] = iso.split("-").map(Number);
  return withYear ? `${MONTHS[m - 1]} ${y}` : MONTHS[m - 1];
}

export function longMonth(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS_LONG[m - 1]} ${y}`;
}

export function axisMoney(dollars: number): string {
  const abs = Math.abs(dollars);
  const sign = dollars < 0 ? "-" : "";
  if (abs >= 1000) {
    const scaled = abs / 1000;
    const body = scaled >= 10 ? Math.round(scaled).toString() : scaled.toFixed(1).replace(/\.0$/, "");
    return `${sign}$${body}k`;
  }
  return `${sign}$${Math.round(abs)}`;
}
