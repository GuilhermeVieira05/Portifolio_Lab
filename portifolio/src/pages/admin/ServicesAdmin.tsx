import React from "react";
import { Box, TextField, MenuItem, Avatar } from "@mui/material";
import { ResourceEditor } from "./components/ResourceEditor";
import { LocalizedTextField } from "./components/LocalizedTextField";
import type { ServiceItem } from "../../Types/ServiceType";
import type { TextItem } from "../../Types/TextItem";
import { serviceIconRegistry } from "../../lib/iconRegistry";

// artes 3D que já existem em /public/3d (o admin pode apontar para qualquer caminho)
const ART = [1, 2, 3, 4, 5, 6].map((n) => ({ label: `Arte 3D ${n}`, value: `/3d/ico${n}.png` }));

const createService = (): ServiceItem => ({ iconName: "Language", title: { pt: "", en: "" }, description: { pt: "", en: "" } });

export const ServicesAdmin: React.FC = () => (
  <ResourceEditor<ServiceItem>
    resource="services"
    title="Serviços"
    itemName="serviço"
    createItem={createService}
    renderItem={(item, update) => {
      const Icon = serviceIconRegistry[item.iconName];
      return (
        <>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
            {item.image ? <Box component="img" src={item.image} alt="" sx={{ width: 64, height: 56, objectFit: "contain" }} /> : <Avatar sx={{ bgcolor: "primary.main" }}>{Icon && <Icon />}</Avatar>}
            <TextField select label="Ícone (se não tiver arte 3D)" value={item.iconName} onChange={(e) => update({ ...item, iconName: e.target.value })} sx={{ minWidth: 230 }}>
              {Object.keys(serviceIconRegistry).map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </TextField>
            <TextField select label="Arte 3D" value={ART.some((a) => a.value === item.image) ? item.image : ""} onChange={(e) => update({ ...item, image: e.target.value || undefined })} sx={{ minWidth: 180 }}>
              <MenuItem value="">Nenhuma (usar ícone)</MenuItem>
              {ART.map((a) => <MenuItem key={a.value} value={a.value}>{a.label}</MenuItem>)}
            </TextField>
          </Box>
          <LocalizedTextField label="Título" value={item.title} onChange={(v) => update({ ...item, title: v })} />
          <LocalizedTextField label="Descrição" value={item.description} onChange={(v) => update({ ...item, description: v })} multiline />
        </>
      );
    }}
  />
);

const createText = (): TextItem => ({ title: { pt: "", en: "" }, description: { pt: "", en: "" } });

type TextListProps = { resource: "faq" | "process"; title: string; itemName: string; titleLabel: string; descLabel: string };

/** FAQ e Processo têm o mesmo formato (título + descrição), então compartilham a tela. */
const TextListAdmin: React.FC<TextListProps> = ({ resource, title, itemName, titleLabel, descLabel }) => (
  <ResourceEditor<TextItem>
    resource={resource}
    title={title}
    itemName={itemName}
    createItem={createText}
    renderItem={(item, update) => (
      <>
        <LocalizedTextField label={titleLabel} value={item.title} onChange={(v) => update({ ...item, title: v })} />
        <LocalizedTextField label={descLabel} value={item.description} onChange={(v) => update({ ...item, description: v })} multiline />
      </>
    )}
  />
);

export const FaqAdmin = () => <TextListAdmin resource="faq" title="Perguntas frequentes" itemName="pergunta" titleLabel="Pergunta" descLabel="Resposta" />;
export const ProcessAdmin = () => <TextListAdmin resource="process" title="Como funciona" itemName="etapa" titleLabel="Etapa" descLabel="Descrição" />;
