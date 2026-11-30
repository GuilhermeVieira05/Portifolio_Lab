import { describe, expect, it } from "vitest";
import experiences from "./experiences.json";
import projects from "./projects.json";
import skills from "./skills.json";
import services from "./services.json";
import faq from "./faq.json";
import process from "./process.json";
import { RESOURCE_REGISTRY } from "../../../api/_lib/data/resourceRegistry";

/** Garante que os JSONs versionados passam nos mesmos validadores que o admin usa ao salvar. */
const DATA = { experiences, projects, skills, services, faq, process } as const;

describe.each(Object.entries(DATA))("%s.json", (name, items) => {
  it("is valid according to the admin validators", () => {
    const registry = RESOURCE_REGISTRY[name as keyof typeof RESOURCE_REGISTRY];
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) expect(() => registry.validateItem(item)).not.toThrow();
  });
});
