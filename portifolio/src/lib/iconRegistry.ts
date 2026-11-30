import type { ElementType } from "react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, SiExpress,
  SiPrisma, SiPostgresql, SiMongodb, SiDocker, SiGit, SiGithub, SiTailwindcss,
  SiMui, SiFigma, SiVite, SiExpo, SiLinux, SiVercel, SiLangchain, SiPython,
  SiOpenai, SiGooglegemini, SiPhp, SiDjango, SiSpringboot, SiRabbitmq,
  SiPytest, SiNeo4J, SiTerraform, SiDart, SiFlutter,
  SiAngular, SiHtml5, SiCss3, SiSass, SiNestjs, SiFastapi, SiN8N, SiMysql, SiRedis, SiGrafana, SiK6, SiJest, SiClaude, SiAnthropic, SiHuggingface, SiOllama,
} from "react-icons/si";
import { FaAws, FaGolang, FaJava } from "react-icons/fa6";
import { BiVector } from "react-icons/bi";
import {
  Language, RocketLaunch, ShoppingCart, Link, Build, Extension, Hub, SmartToy, Storage,
} from "@mui/icons-material";

export const skillIconRegistry: Record<string, ElementType> = {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, SiExpress,
  SiPrisma, SiPostgresql, SiMongodb, SiDocker, SiGit, SiGithub, SiTailwindcss,
  SiMui, SiFigma, SiVite, SiExpo, SiLinux, SiVercel, SiLangchain, SiPython,
  SiOpenai, SiGooglegemini, SiPhp, SiDjango, SiSpringboot, SiRabbitmq,
  SiPytest, SiNeo4J, SiTerraform, SiDart, SiFlutter,
  SiAngular, SiHtml5, SiCss3, SiSass, SiNestjs, SiFastapi, SiN8N, SiMysql, SiRedis, SiGrafana, SiK6, SiJest, SiClaude, SiAnthropic, SiHuggingface, SiOllama,
  FaAws, FaGolang, FaJava,
  BiVector,
};

export const serviceIconRegistry: Record<string, ElementType> = {
  Language, RocketLaunch, ShoppingCart, Link, Build, Extension, Hub, SmartToy, Storage,
};

export function resolveSkillIcon(iconName: string): ElementType {
  const icon = skillIconRegistry[iconName];
  if (!icon) throw new Error(`Unknown skill icon: ${iconName}`);
  return icon;
}

export function resolveServiceIcon(iconName: string): ElementType {
  const icon = serviceIconRegistry[iconName];
  if (!icon) throw new Error(`Unknown service icon: ${iconName}`);
  return icon;
}
