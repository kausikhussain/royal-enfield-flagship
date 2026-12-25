const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount) || amount <= 0) {
    return "Not published";
  }
  return inrFormatter.format(amount);
}

export function formatSpec(value: string | number | null | undefined, unit = ""): string {
  if (value === null || value === undefined || value === "") {
    return "Not published";
  }
  const str = String(value).trim();
  if (!str || str.toLowerCase() === "not published") {
    return "Not published";
  }
  return unit ? `${str} ${unit}` : str;
}

export function formatPriceRange(min: number | null, max: number | null): string {
  if (min === null || min <= 0) return "Not published";
  if (max === null || max <= min) return `${formatINR(min)}*`;
  return `${formatINR(min)} – ${formatINR(max)}*`;
}
