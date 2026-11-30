import React from "react";
import { TextField, MenuItem, Avatar } from "@mui/material";
import { ResourceEditor } from "./components/ResourceEditor";
import type { SkillData, SkillCategory } from "../../Types/SkillType";
import { skillIconRegistry } from "../../lib/iconRegistry";

const CATEGORIES: SkillCategory[] = ["Frontend", "Backend", "Mobile", "Database", "DevOps", "Testing", "Design", "Tools", "Outros"];

const create = (): SkillData => ({ id: `skill-${Date.now()}`, name: "", iconName: "SiReact", category: "Frontend", color: "#36BCF7", bg: "#0B2C3C", ariaLabel: "" });

export const SkillsAdmin: React.FC = () => (
  <ResourceEditor<SkillData>
    resource="skills"
    title="Skills"
    itemName="skill"
    compact
    createItem={create}
    renderItem={(item, update) => {
      const Icon = skillIconRegistry[item.iconName];
      return (
        <>
          <Avatar sx={{ bgcolor: item.bg, width: 44, height: 44, color: item.color }}>{Icon && <Icon />}</Avatar>
          <TextField label="Nome" value={item.name} onChange={(e) => update({ ...item, name: e.target.value, ariaLabel: item.ariaLabel || e.target.value })} sx={{ minWidth: 160 }} />
          <TextField select label="Ícone" value={item.iconName} onChange={(e) => update({ ...item, iconName: e.target.value })} sx={{ minWidth: 170 }}>
            {Object.keys(skillIconRegistry).map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
          </TextField>
          <TextField select label="Categoria" value={item.category} onChange={(e) => update({ ...item, category: e.target.value as SkillCategory })} sx={{ minWidth: 150 }}>
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>
          <TextField label="Cor" type="color" value={item.color} onChange={(e) => update({ ...item, color: e.target.value })} sx={{ width: 70 }} />
          <TextField label="Fundo" type="color" value={item.bg.length === 7 ? item.bg : "#000000"} onChange={(e) => update({ ...item, bg: e.target.value })} sx={{ width: 70 }} />
        </>
      );
    }}
  />
);
