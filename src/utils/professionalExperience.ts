interface ExperienceRange {
  startDate: string;
  endDate: string | null;
}

const day = 86_400_000;
const fallback = "5+ years";

function parseDay(value: string) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return NaN;
  }
  return date.getTime() / day;
}

export function calculateProfessionalExperience(
  experiences: ExperienceRange[],
  referenceDate = new Date(),
) {
  if (!Array.isArray(experiences) || !Number.isFinite(referenceDate.getTime())) {
    return fallback;
  }

  const today = Math.floor(referenceDate.getTime() / day);
  const ranges = experiences.flatMap((role) => {
    const start = parseDay(role?.startDate);
    const end = role?.endDate === null ? today : parseDay(role?.endDate);
    if (!(start <= end && start <= today)) return [];
    return [{ start, end: Math.min(end, today) }];
  });

  if (!ranges.length) return fallback;
  ranges.sort((a, b) => a.start - b.start);

  // Both endpoints count. Only add days beyond the last covered date.
  let days = 0;
  let coveredThrough = -Infinity;
  for (const { start, end } of ranges) {
    days += Math.max(0, end - Math.max(start, coveredThrough + 1) + 1);
    coveredThrough = Math.max(coveredThrough, end);
  }

  // Use whole-day thresholds for the average Gregorian year, including leap days.
  const years = Math.floor((days + 0.5) / 365.2425);
  if (years === 0) return "less than a year";
  return years === 1 ? "1+ year" : `${years}+ years`;
}
