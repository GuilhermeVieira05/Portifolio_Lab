import React, { useEffect, useMemo, useState } from "react";
import { Alert, Box, Card, CardContent, CircularProgress, FormControlLabel, Switch, ToggleButton, ToggleButtonGroup, Tooltip, Typography } from "@mui/material";
import { AdminLayout } from "./AdminLayout";
import { AdminApiError, fetchAnalytics, type AnalyticsReport, type Ranked } from "../../api/adminApi";
import { isTrackingOptedOut, setTrackingOptOut } from "../../lib/analytics";

type Report = Extract<AnalyticsReport, { configured: true }>;

const TARGET_LABELS: Record<string, string> = { whatsapp: "WhatsApp", email: "E-mail", linkedin: "LinkedIn", github: "GitHub", curriculo: "Currículo", externo: "Outros links" };
const PAGE_LABELS: Record<string, string> = { "/": "Início", "/sobre": "Sobre", "/habilidades": "Habilidades", "/projetos": "Projetos", "/contato": "Contato", outras: "Outras" };
const FROM_LABELS: Record<string, string> = { hero: "Topo da página", cta: "Faixa de contato", sobre: "Sobre", servicos: "Serviços", contato: "Página de contato", projetos: "Projetos", fab: "Botão flutuante", nav: "Menu", rodape: "Rodapé", pagina: "Outros" };
const DEVICE_LABELS: Record<string, string> = { mobile: "Celular", desktop: "Computador", tablet: "Tablet" };

const countryNames = new Intl.DisplayNames(["pt-BR"], { type: "region" });
const countryLabel = (code: string) => {
  try {
    return code === "??" ? "Desconhecido" : countryNames.of(code) ?? code;
  } catch {
    return code;
  }
};
const dayLabel = (iso: string) => iso.slice(8) + "/" + iso.slice(5, 7);
const nf = new Intl.NumberFormat("pt-BR");

const Stat: React.FC<{ label: string; value: string; hint?: string }> = ({ label, value, hint }) => (
  <Card>
    <CardContent>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="h4" fontWeight={800} sx={{ my: 0.5 }}>{value}</Typography>
      {hint && <Typography variant="caption" color="text.secondary">{hint}</Typography>}
    </CardContent>
  </Card>
);

/** Lista ranqueada com barra proporcional; `format` traduz a chave em rótulo. */
const RankCard: React.FC<{ title: string; items: Ranked[]; format?: (key: string) => string; empty?: string }> = ({ title, items, format = (k) => k, empty = "Sem dados ainda" }) => {
  const max = Math.max(1, ...items.map((i) => i.count));
  return (
    <Card>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5 }}>{title}</Typography>
        {items.length === 0 && <Typography variant="body2" color="text.secondary">{empty}</Typography>}
        {items.slice(0, 8).map((item) => (
          <Box key={item.key} sx={{ mb: 1.25 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
              <Typography variant="body2" noWrap>{format(item.key)}</Typography>
              <Typography variant="body2" fontWeight={700}>{nf.format(item.count)}</Typography>
            </Box>
            <Box sx={{ height: 6, borderRadius: 3, bgcolor: "rgba(255,255,255,.08)", mt: 0.5 }}>
              <Box sx={{ height: "100%", width: `${(item.count / max) * 100}%`, borderRadius: 3, background: "linear-gradient(90deg,#7C5CFF,#22D3EE)" }} />
            </Box>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

const DailyChart: React.FC<{ days: Report["days"] }> = ({ days }) => {
  const max = Math.max(1, ...days.map((d) => d.views));
  return (
    <Card>
      <CardContent>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>Visitas por dia</Typography>
        <Box role="img" aria-label="Gráfico de visualizações por dia" sx={{ display: "flex", alignItems: "flex-end", gap: days.length > 40 ? "2px" : "4px", height: 150 }}>
          {days.map((d) => (
            <Tooltip key={d.date} title={`${dayLabel(d.date)}: ${d.views} visualizações, ${d.visitors} visitantes, ${d.clicks} cliques`} arrow>
              <Box sx={{ flex: 1, minWidth: 0, height: `${Math.max((d.views / max) * 100, d.views ? 3 : 0.8)}%`, borderRadius: "4px 4px 0 0", background: d.views ? "linear-gradient(180deg,#22D3EE,#7C5CFF)" : "rgba(255,255,255,.1)" }} />
            </Tooltip>
          ))}
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
          <Typography variant="caption" color="text.secondary">{dayLabel(days[0].date)}</Typography>
          <Typography variant="caption" color="text.secondary">{dayLabel(days[days.length - 1].date)}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export const AnalyticsAdmin: React.FC = () => {
  const [range, setRange] = useState<7 | 30 | 90>(30);
  const [report, setReport] = useState<AnalyticsReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [optOut, setOptOut] = useState(isTrackingOptedOut);

  useEffect(() => {
    let cancelled = false;
    setReport(null);
    setError(null);
    fetchAnalytics(range)
      .then((r) => !cancelled && setReport(r))
      .catch((e) => !cancelled && setError(e instanceof AdminApiError ? e.message : "Erro ao carregar métricas"));
    return () => {
      cancelled = true;
    };
  }, [range]);

  const conversion = useMemo(() => {
    if (!report?.configured || report.totals.visitors === 0) return "—";
    return `${((report.totals.contacts / report.totals.visitors) * 100).toFixed(1).replace(".", ",")}%`;
  }, [report]);

  return (
    <AdminLayout title="Métricas" maxWidth="lg">
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 3 }}>
        <ToggleButtonGroup exclusive size="small" value={range} onChange={(_, v) => v && setRange(v)} aria-label="Período">
          <ToggleButton value={7}>7 dias</ToggleButton>
          <ToggleButton value={30}>30 dias</ToggleButton>
          <ToggleButton value={90}>90 dias</ToggleButton>
        </ToggleButtonGroup>
        <FormControlLabel
          control={<Switch checked={optOut} onChange={(e) => { setTrackingOptOut(e.target.checked); setOptOut(e.target.checked); }} />}
          label="Não contar minhas visitas neste navegador"
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!report && !error && <Box sx={{ display: "grid", placeItems: "center", py: 8 }}><CircularProgress /></Box>}

      {report && !report.configured && (
        <Alert severity="info">
          As métricas ainda não estão ativas. Conecte um banco Redis gratuito do Upstash ao projeto na Vercel (Storage → Upstash Redis) e faça um novo deploy. Os dados começam a ser contados a partir daí.
        </Alert>
      )}

      {report?.configured && (
        <Box sx={{ display: "grid", gap: 2 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2 }}>
            <Stat label="Visitantes" value={nf.format(report.totals.visitors)} hint="Pessoas diferentes (anônimo)" />
            <Stat label="Visualizações" value={nf.format(report.totals.views)} hint="Páginas abertas" />
            <Stat label="Cliques para contato" value={nf.format(report.totals.contacts)} hint="WhatsApp, e-mail e LinkedIn" />
            <Stat label="Taxa de contato" value={conversion} hint="Cliques ÷ visitantes" />
          </Box>
          <DailyChart days={report.days} />
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2 }}>
            <RankCard title="Cliques por destino" items={report.clicks} format={(k) => TARGET_LABELS[k] ?? k} />
            <RankCard title="De onde clicaram" items={report.clickPlaces} format={(k) => { const [t, f] = k.split("@"); return `${TARGET_LABELS[t] ?? t} · ${FROM_LABELS[f] ?? f}`; }} />
            <RankCard title="Páginas mais vistas" items={report.pages} format={(k) => PAGE_LABELS[k] ?? k} />
            <RankCard title="Como chegaram" items={report.referrers} format={(k) => (k === "direto" ? "Direto / WhatsApp / app" : k)} />
            <RankCard title="Países" items={report.countries} format={countryLabel} />
            <RankCard title="Dispositivos" items={report.devices} format={(k) => DEVICE_LABELS[k] ?? k} />
          </Box>
          <Typography variant="caption" color="text.secondary">
            Sem cookies e sem guardar IP: só contadores anônimos. Datas em UTC. Quem abre o link pelo WhatsApp ou por apps aparece como "Direto".
          </Typography>
        </Box>
      )}
    </AdminLayout>
  );
};
