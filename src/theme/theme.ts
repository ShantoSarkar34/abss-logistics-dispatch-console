import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#14325C" },
    secondary: { main: "#0F766E" },
    background: { default: "#F3F5F7", paper: "#FFFFFF" },
    success: { main: "#1E7F4F" },
    warning: { main: "#B45309" },
    error: { main: "#C0362C" },
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: '"IBM Plex Sans", "Segoe UI", sans-serif',
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiPaper: { defaultProps: { elevation: 0, variant: "outlined" } },
    MuiAppBar: { defaultProps: { variant: "elevation" } },
    MuiTableCell: {
      styleOverrides: { root: { fontVariantNumeric: "tabular-nums" } },
    },
  },
});
