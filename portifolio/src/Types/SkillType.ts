import type { SKILL_CATEGORIES } from "../lib/skillCategories";

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export interface SkillData {
  id: string;
  name: string;
  iconName: string;
  category: SkillCategory;
  color: string;
  bg: string;
  ariaLabel: string;
}
