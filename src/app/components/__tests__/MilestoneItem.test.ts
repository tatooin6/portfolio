import { expect, test } from "@jest/globals";
import { createElement } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Experience from "@/app/experience/page";
import experienceData from "@/app/content/experience.json";
import MilestoneItem from "../MilestoneItem";
import { technologies, isTechnologyId } from "../common/technologies";

const milestone = {
  title: "Developer",
  startDate: new Date("2026-10-05"),
  endDate: null,
  summary: "Summary",
};

test("each role reveals only its own labeled technologies below the description", () => {
  render(Experience());
  const entries = screen.getAllByRole("listitem");
  expect(entries).toHaveLength(7);
  expect(screen.queryByText("Technologies used")).toBeNull();

  experienceData.forEach((role, index) => {
    const entry = within(entries[index]);
    const button = entry.getByRole("button", { name: "See more" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const heading = entry.getByText("Technologies used");
    expect(entry.getByText(role.extendedDescription).nextElementSibling).toContainElement(heading);
    expect(heading.parentElement?.nextElementSibling).toBe(button);
    expect(role.technologies.length).toBeGreaterThan(0);
    for (const id of role.technologies) {
      if (!isTechnologyId(id)) throw new Error(`Unknown technology: ${id}`);
      expect(entry.getByText(technologies[id].description)).toBeVisible();
    }
    expect(entry.queryByRole("img")).toBeNull();
    expect(screen.getAllByText("Technologies used")).toHaveLength(1);
    fireEvent.click(entry.getByRole("button", { name: "See less" }));
    expect(entry.queryByText("Technologies used")).toBeNull();
    expect(entry.queryByText(role.extendedDescription)).toBeNull();
  });
});

test("technology-only entries ignore duplicates and unknown identifiers", () => {
  render(createElement(MilestoneItem, {
    milestone: { ...milestone, technologies: ["git", "git", "unknown", "constructor"] },
    isLast: true,
  }));
  fireEvent.click(screen.getByRole("button", { name: "See more" }));
  expect(screen.getByText("Git")).toBeVisible();
  expect(screen.queryByText("unknown")).toBeNull();
});

test("only abbreviated companies expose a distinct accessible description", () => {
  render(Experience());
  const agetic = screen.getByRole("button", { name: "AGETIC" });
  const abe = screen.getByRole("button", { name: "ABE" });
  expect(agetic).toHaveAccessibleDescription(
    "Agencia de Gobierno Electrónico y Tecnologías de Información y Comunicación",
  );
  expect(abe).toHaveAccessibleDescription("Agencia Boliviana Espacial (Bolivian Space Agency)");
  expect(agetic.getAttribute("aria-describedby")).not.toBe(abe.getAttribute("aria-describedby"));
  expect(screen.queryByRole("button", { name: "Grupo SGS" })).toBeNull();
  expect(screen.queryByRole("tooltip")).toBeNull();

  fireEvent.focus(agetic);
  expect(screen.getByRole("tooltip")).toHaveTextContent("Agencia de Gobierno");
  fireEvent.keyDown(agetic, { key: "Escape" });
  expect(screen.queryByRole("tooltip")).toBeNull();
  fireEvent.click(abe);
  expect(screen.getByRole("tooltip")).toHaveTextContent("Bolivian Space Agency");
  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole("tooltip")).toBeNull();
});

test("missing, blank or identical names do not create triggers", () => {
  for (const names of [
    { companyFullName: "Full name" },
    { company: "Example" },
    { company: "Example", companyFullName: "   " },
    { company: "Example", companyFullName: " Example " },
  ]) {
    const view = render(createElement(MilestoneItem, {
      milestone: { ...milestone, ...names },
      isLast: true,
    }));
    expect(screen.queryByRole("button")).toBeNull();
    if (names.company) expect(screen.getByText(names.company)).toBeVisible();
    view.unmount();
  }
});

test("empty or unsupported lists do not create empty sections", () => {
  for (const ids of [undefined, [], ["unknown"]]) {
    const props = { milestone: { ...milestone, technologies: ids }, isLast: true };
    const view = render(createElement(MilestoneItem, props));
    expect(screen.queryByRole("button")).toBeNull();
    view.rerender(createElement(MilestoneItem, {
      ...props,
      milestone: { ...props.milestone, extendedDescription: "Details" },
    }));
    fireEvent.click(screen.getByRole("button", { name: "See more" }));
    expect(screen.getByText("Details")).toBeVisible();
    expect(screen.queryByText("Technologies used")).toBeNull();
    view.unmount();
  }
});
