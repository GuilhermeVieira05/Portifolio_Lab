import React from "react";
import { TextField, MenuItem, Chip, Box, FormControlLabel, Switch } from "@mui/material";
import { ResourceEditor } from "./components/ResourceEditor";
import { LocalizedTextField } from "./components/LocalizedTextField";
import { MediaField } from "./components/MediaField";
import type { CardType } from "../../Types/cardType";
import type { LocalizedText } from "../../Types/LocalizedText";

// as categorias viram os filtros da página de projetos (o site traduz estes nomes)
const TYPES = ["Sistemas", "Sites", "IA", "Loja online", "Outros"];
const STATUSES: LocalizedText[] = [
  { pt: "Finalizado", en: "Finished" },
  { pt: "Em Andamento", en: "In Progress" },
];

const create = (): CardType => ({
  id: `proj-${Date.now()}`,
  title: { pt: "", en: "" },
  description: { pt: "", en: "" },
  languages: [],
  type: TYPES[0],
  status: STATUSES[0],
  date: "",
});

export const ProjectsAdmin: React.FC = () => (
  <ResourceEditor<CardType>
    resource="projects"
    title="Projetos"
    itemName="projeto"
    createItem={create}
    renderItem={(item, update) => (
      <>
        <LocalizedTextField label="Título" value={item.title} onChange={(v) => update({ ...item, title: v })} />
        <LocalizedTextField label="Descrição" value={item.description} onChange={(v) => update({ ...item, description: v })} multiline />
        <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
          <TextField select label="Categoria" value={TYPES.includes(item.type) ? item.type : "Outros"} onChange={(e) => update({ ...item, type: e.target.value })} sx={{ minWidth: 200 }}>
            {TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </TextField>
          <TextField
            select
            label="Status"
            value={STATUSES.find((s) => s.pt === item.status.pt)?.pt ?? STATUSES[0].pt}
            onChange={(e) => update({ ...item, status: STATUSES.find((s) => s.pt === e.target.value)! })}
            sx={{ minWidth: 200 }}
          >
            {STATUSES.map((s) => <MenuItem key={s.pt} value={s.pt}>{s.pt}</MenuItem>)}
          </TextField>
          <TextField label="Data (DD/MM/AAAA)" value={item.date} onChange={(e) => update({ ...item, date: e.target.value })} sx={{ minWidth: 180 }} />
        </Box>
        <FormControlLabel
          control={<Switch checked={!!item.highlight} onChange={(e) => update({ ...item, highlight: e.target.checked })} />}
          label="Destaque na página inicial (o primeiro destaque aparece maior)"
        />
        <TextField
          label="Tecnologias (separadas por vírgula)"
          value={item.languages.join(", ")}
          onChange={(e) => update({ ...item, languages: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })}
          fullWidth
        />
        {item.languages.length > 0 && (
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {item.languages.map((lang) => <Chip key={lang} label={lang} size="small" />)}
          </Box>
        )}
        <TextField label="Link do site (opcional)" value={item.siteLink ?? ""} onChange={(e) => update({ ...item, siteLink: e.target.value })} fullWidth />
        <TextField label="Link do GitHub (opcional)" value={item.gitHubLink ?? ""} onChange={(e) => update({ ...item, gitHubLink: e.target.value })} fullWidth />
        <MediaField kind="image" label="Captura de tela (aparece no mockup do navegador)" value={item.image} baseName={item.id} onChange={(url) => update({ ...item, image: url })} />
        <MediaField kind="video" label="Vídeo (opcional)" value={item.video} baseName={item.id} onChange={(url) => update({ ...item, video: url })} />
      </>
    )}
  />
);
