import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { uploadProjectMedia, AdminApiError } from "../../../api/adminApi";
import { fileToBase64, slugify } from "../lib/files";

type Props = {
  kind: "image" | "video";
  label: string;
  value?: string;
  /** Usado para nomear o arquivo enviado (ex.: o id do projeto). */
  baseName: string;
  onChange: (url: string) => void;
};

const ACCEPT = {
  image: "image/png,image/jpeg,image/gif,image/webp",
  video: "video/mp4,video/webm,video/quicktime",
};

/** Upload de imagem/vídeo (vai para o repositório via API) ou caminho manual. */
export const MediaField: React.FC<Props> = ({ kind, label, value, baseName, onChange }) => {
  const [status, setStatus] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setStatus("Enviando...");
    try {
      const base64 = await fileToBase64(file);
      const ext = file.name.split(".").pop() ?? "";
      const { url } = await uploadProjectMedia(base64, `${slugify(baseName || `media-${Date.now()}`)}.${ext}`, kind);
      onChange(url);
      setStatus("Enviado.");
    } catch (err) {
      setStatus(err instanceof AdminApiError ? err.message : "Erro ao enviar arquivo");
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <Typography variant="subtitle2" color="text.secondary">{label}</Typography>
      {value && kind === "image" && (
        <Box component="img" src={value} alt="" sx={{ maxWidth: 240, maxHeight: 140, objectFit: "cover", borderRadius: 2, border: "1px solid rgba(255,255,255,0.12)" }} />
      )}
      {value && kind === "video" && (
        <Box component="video" src={value} controls sx={{ maxWidth: 240, maxHeight: 140, borderRadius: 2, border: "1px solid rgba(255,255,255,0.12)" }} />
      )}
      <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
        <Button variant="outlined" component="label" size="small" startIcon={<UploadFileIcon />}>
          {kind === "image" ? "Enviar imagem" : "Enviar vídeo"}
          <input type="file" accept={ACCEPT[kind]} hidden onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
        </Button>
        <TextField label="ou caminho manual" value={value ?? ""} onChange={(e) => onChange(e.target.value)} size="small" sx={{ minWidth: 220 }} />
      </Box>
      {status && <Typography variant="body2" color="text.secondary">{status}</Typography>}
    </Box>
  );
};
