import React from "react";
import { TextField, MenuItem, Chip } from "@mui/material";
import { ResourceEditor } from "./components/ResourceEditor";
import { LocalizedTextField } from "./components/LocalizedTextField";
import type { ExperienceType } from "../../Types/ExperienceType";
import type { LocalizedText } from "../../Types/LocalizedText";

const TYPES: { value: string; text: LocalizedText }[] = [
  { value: "Trabalho", text: { pt: "Trabalho", en: "Work" } },
  { value: "Estudo", text: { pt: "Estudo", en: "Study" } },
  { value: "Voluntariado", text: { pt: "Voluntariado", en: "Volunteering" } },
];

const create = (): ExperienceType => ({
  id: `exp-${Date.now()}`,
  role: { pt: "", en: "" },
  company: { pt: "", en: "" },
  startDate: "",
  finalDate: null,
  description: { pt: "", en: "" },
  type: TYPES[0].text,
});

export const ExperiencesAdmin: React.FC = () => (
  <ResourceEditor<ExperienceType>
    resource="experiences"
    title="Experiências"
    itemName="experiência"
    createItem={create}
    itemLabel={(item, i) => (
      <>
        Experiência {i + 1}
        {item.startDate && <Chip size="small" sx={{ ml: 1 }} label={`${item.startDate} — ${item.finalDate ?? "atual"}`} />}
      </>
    )}
    renderItem={(item, update) => (
      <>
        <LocalizedTextField label="Cargo" value={item.role} onChange={(v) => update({ ...item, role: v })} />
        <LocalizedTextField label="Empresa" value={item.company} onChange={(v) => update({ ...item, company: v })} />
        <TextField
          select
          label="Tipo"
          value={TYPES.find((t) => t.value === item.type.pt)?.value ?? ""}
          onChange={(e) => update({ ...item, type: TYPES.find((t) => t.value === e.target.value)!.text })}
          helperText="Define em qual bloco da página Sobre aparece"
        >
          {TYPES.map((t) => <MenuItem key={t.value} value={t.value}>{t.text.pt}</MenuItem>)}
        </TextField>
        <TextField label="Início (MM/AAAA ou AAAA)" value={item.startDate} onChange={(e) => update({ ...item, startDate: e.target.value })} helperText="Ex: 01/2025 ou 2025" />
        <TextField
          label="Fim (MM/AAAA ou AAAA)"
          value={item.finalDate ?? ""}
          onChange={(e) => update({ ...item, finalDate: e.target.value || null })}
          helperText="Deixe em branco se for o atual"
        />
        <LocalizedTextField
          label="Descrição"
          value={item.description}
          onChange={(v) => update({ ...item, description: v })}
          helperText={'Uma linha começando com "- " vira tópico. "Título: texto" deixa o título em negrito.'}
          multiline
        />
      </>
    )}
  />
);
