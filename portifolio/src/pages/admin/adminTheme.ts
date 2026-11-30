import { createTheme } from "@mui/material/styles";
import { siteTheme } from "../../theme/siteTheme";

/** O admin usa o mesmo tema do site (vidro escuro + gradiente) e só ajusta o que é específico de formulário. */
export const adminTheme = createTheme(siteTheme, {
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(20,20,36,.62)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,.12)",
          borderRadius: 20,
          boxShadow: "0 30px 60px -20px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.12)",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: "rgba(255,255,255,.05)", borderRadius: 14 },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: "linear-gradient(135deg,#7C5CFF,#4F46E5 55%,#22A8E8)",
          boxShadow: "0 10px 36px -8px rgba(124,92,255,.8), inset 0 1px 0 rgba(255,255,255,.35)",
        },
        outlined: { borderColor: "rgba(255,255,255,.12)", backgroundColor: "rgba(255,255,255,.055)" },
      },
    },
    MuiAlert: { styleOverrides: { root: { borderRadius: 14 } } },
  },
});
