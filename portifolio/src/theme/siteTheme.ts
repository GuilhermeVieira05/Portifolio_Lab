import { createTheme } from "@mui/material/styles";
import { tokens } from "./tokens";

/** Tema MUI compartilhado pelo site e pelo admin (o admin só estende). */
export const siteTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: tokens.violet },
    secondary: { main: tokens.cyan },
    background: { default: tokens.bg, paper: "#12121E" },
    text: { primary: tokens.text, secondary: tokens.muted },
  },
  typography: { fontFamily: tokens.font },
  shape: { borderRadius: 14 },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: "none", fontWeight: 700, borderRadius: 999 } },
    },
  },
});
