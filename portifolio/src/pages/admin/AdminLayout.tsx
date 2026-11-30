import React from "react";
import { Box, Container, Typography, IconButton, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import { logout } from "../../api/adminApi";

type Props = {
  title: string;
  children: React.ReactNode;
  /** Set to false on the dashboard itself, where there's nothing to go back to. */
  showBackButton?: boolean;
  /** Largura do conteúdo; telas com formulários largos usam "md", listas curtas "sm". */
  maxWidth?: "sm" | "md" | "lg";
};

export const AdminLayout: React.FC<Props> = ({ title, children, showBackButton = true, maxWidth = "md" }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <Box sx={{ minHeight: "100vh", position: "relative", overflow: "clip" }}>
      <div className="glow g1" />
      <div className="glow g2" />
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 14,
          zIndex: 30,
          mx: "auto",
          mt: 1.75,
          maxWidth: 1180,
          px: { xs: 1.5, sm: 2.5 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            py: 1,
            pl: showBackButton ? 1 : 2.5,
            pr: 1.5,
            bgcolor: "rgba(18,18,30,.72)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 999,
          }}
        >
          {showBackButton && (
            <IconButton color="inherit" aria-label="voltar" onClick={() => navigate("/admin")}>
              <ArrowBackIcon />
            </IconButton>
          )}
          <Box className="dot" sx={{ width: 12, height: 12, borderRadius: "50%", flexShrink: 0 }} />
          <Typography component="h1" variant="h6" sx={{ flexGrow: 1, fontWeight: 800, letterSpacing: "-.02em" }}>
            {title}
          </Typography>
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleLogout}>
            Sair
          </Button>
        </Box>
      </Box>

      <Container maxWidth={maxWidth} sx={{ py: { xs: 3, sm: 5 }, position: "relative" }}>
        {children}
      </Container>
    </Box>
  );
};
