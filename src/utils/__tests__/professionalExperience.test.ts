import { expect, test } from "@jest/globals";
import { render, screen, fireEvent } from "@testing-library/react";
import Experience from "@/app/experience/page";
import experienceData from "@/app/content/experience.json";
import { titleFormat } from "../dateUtils";
import { calculateProfessionalExperience } from "../professionalExperience";

const reference = new Date("2026-12-28");
const role = (startDate: string, endDate: string | null) => ({ startDate, endDate });
const first = role("2021-01-01", "2021-12-31");

test("counts completed years and excludes gaps", () => {
  expect(calculateProfessionalExperience([first], reference)).toBe("1+ year");
  const later = role("2024-01-01", "2024-12-31");
  expect(calculateProfessionalExperience([later, first], reference)).toBe("2+ years");
});

test("counts overlapping and adjacent periods once", () => {
  const overlap = role("2021-06-01", "2022-12-31");
  const adjacent = role("2022-01-01", "2022-12-31");
  expect(calculateProfessionalExperience([first, overlap], reference)).toBe("2+ years");
  expect(calculateProfessionalExperience([first, adjacent], reference)).toBe("2+ years");
});

test("limits ongoing and future periods to the reference date", () => {
  const ongoing = role("2025-12-29", null);
  const future = role("2027-01-01", null);
  const partial = role("2025-12-29", "2028-01-01");
  expect(calculateProfessionalExperience([ongoing, future], reference)).toBe("1+ year");
  expect(calculateProfessionalExperience([partial], reference)).toBe("1+ year");
  expect(calculateProfessionalExperience(experienceData, reference)).toBe("5+ years");
});

test("uses the fallback for empty or invalid data and ignores malformed ranges", () => {
  const invalid = [role("2021-02-30", null), role("2022-01-01", "2021-01-01")];
  expect(calculateProfessionalExperience([], reference)).toBe("5+ years");
  expect(calculateProfessionalExperience(invalid, reference)).toBe("5+ years");
  expect(calculateProfessionalExperience([...invalid, first], reference)).toBe("1+ year");
});

test("does not round partial years up", () => {
  expect(calculateProfessionalExperience([role("2021-01-01", "2021-12-30")], reference))
    .toBe("less than a year");
  expect(calculateProfessionalExperience([role("2021-01-01", "2022-12-01")], reference))
    .toBe("1+ year");
});

test("formats the UTC month and ongoing roles", () => {
  expect(titleFormat("2026-10-01")).toBe("October 2026");
  expect(titleFormat(new Date("2026-01-01"))).toBe("January 2026");
  expect(titleFormat(null)).toBe("Present");
});

test("renders the seven roles in order and expands the current role", () => {
  render(Experience());
  const entries = screen.getAllByRole("listitem");
  expect(entries).toHaveLength(7);
  expect(entries[0]).toHaveTextContent("MYAPPS S.R.L.");
  expect(entries[0]).toHaveTextContent("Present");
  expect(entries[1]).toHaveTextContent("Grupo SGS");
  fireEvent.click(screen.getAllByText("See more")[0]);
  expect(entries[0]).toHaveTextContent("Redis/Valkey");
  fireEvent.click(screen.getByText("See less"));
  expect(entries[0]).not.toHaveTextContent("Redis/Valkey");
});
