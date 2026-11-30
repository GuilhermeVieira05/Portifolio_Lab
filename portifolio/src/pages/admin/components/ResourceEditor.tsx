import React, { useEffect, useState } from "react";
import { Box, Typography, Button, IconButton, Paper, Alert, Divider } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import { useAdminResource } from "../hooks/useAdminResource";
import { useSaveFeedback } from "../hooks/useSaveFeedback";
import { AdminLayout } from "../AdminLayout";

type Props<T> = {
  /** Nome do recurso na API (/api/admin/data/<resource>). */
  resource: string;
  title: string;
  /** Rótulos em português: "projeto", "skill"... usados nos botões e mensagens. */
  itemName: string;
  createItem: () => T;
  /** Formulário de um item. `update` recebe o item inteiro já alterado. */
  renderItem: (item: T, update: (next: T) => void, index: number) => React.ReactNode;
  /** Texto curto no topo do cartão ("Projeto 1", "Pergunta 2"...). Opcional. */
  itemLabel?: (item: T, index: number) => React.ReactNode;
  /** Layout compacto (uma linha por item), usado pelas skills. */
  compact?: boolean;
  maxWidth?: "sm" | "md" | "lg";
  intro?: string;
};

/**
 * Editor genérico de uma lista JSON: carrega, edita em rascunho, adiciona/remove e salva.
 * Todas as telas de lista do admin (experiências, projetos, skills, serviços, FAQ, processo) usam este componente.
 */
export function ResourceEditor<T>({ resource, title, itemName, createItem, renderItem, itemLabel, compact, maxWidth, intro }: Props<T>) {
  const { items, loading, saving, error, save } = useAdminResource<T>(resource);
  const { justSaved, notifySaved } = useSaveFeedback();
  const [draft, setDraft] = useState<T[]>([]);

  useEffect(() => setDraft(items), [items]);

  const update = (index: number) => (next: T) => setDraft((prev) => prev.map((item, i) => (i === index ? next : item)));
  const remove = (index: number) => setDraft((prev) => prev.filter((_, i) => i !== index));
  const add = () => setDraft((prev) => [...prev, createItem()]);

  const handleSave = async () => {
    try {
      await save(draft);
      notifySaved();
    } catch {
      // o erro já fica em `error` (useAdminResource)
    }
  };

  return (
    <AdminLayout title={title} maxWidth={maxWidth}>
      {loading ? (
        <Typography color="text.secondary">Carregando...</Typography>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {intro && <Typography color="text.secondary">{intro}</Typography>}
          {error && <Alert severity="error">{error}</Alert>}
          {justSaved && <Alert severity="success">Alterações salvas. O site atualiza em cerca de um minuto.</Alert>}
          {draft.length === 0 && <Typography color="text.secondary">Nenhum item cadastrado ainda.</Typography>}

          {draft.map((item, index) => (
            <Paper key={index} sx={{ p: compact ? 2.5 : 3 }}>
              <Box sx={{ display: "flex", flexDirection: compact ? "row" : "column", gap: 2, alignItems: compact ? "center" : "stretch" }}>
                {!compact && (
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="subtitle2" color="text.secondary" component="div">
                      {itemLabel ? itemLabel(item, index) : `${itemName.charAt(0).toUpperCase()}${itemName.slice(1)} ${index + 1}`}
                    </Typography>
                    <IconButton onClick={() => remove(index)} aria-label={`remover ${itemName}`} color="error">
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                )}
                <Box sx={{ display: "flex", flexWrap: compact ? "wrap" : "nowrap", flexDirection: compact ? "row" : "column", gap: 2, alignItems: compact ? "center" : "stretch", flex: 1 }}>
                  {renderItem(item, update(index), index)}
                </Box>
                {compact && (
                  <IconButton onClick={() => remove(index)} aria-label={`remover ${itemName}`} color="error">
                    <DeleteIcon />
                  </IconButton>
                )}
              </Box>
            </Paper>
          ))}

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button variant="outlined" startIcon={<AddIcon />} onClick={add}>
              Adicionar {itemName}
            </Button>
            <Button variant="contained" startIcon={<SaveIcon />} disabled={saving} onClick={handleSave}>
              {saving ? "Salvando..." : "Salvar alterações"}
            </Button>
          </Box>
        </Box>
      )}
    </AdminLayout>
  );
}
