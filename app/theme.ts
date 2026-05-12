import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#f5f4f0",
      paper: "#ffffff",
    },
    primary: {
      main: "#1a1a1a",
    },
    secondary: {
      main: "#5c7c5c",
    },
    text: {
      primary: "#1a1a1a",
      secondary: "#6b6b6b",
    },
  },
  typography: {
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          border: "1px solid #e8e6e0",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none" as const,
          boxShadow: "none",
        },
      },
    },
  },
});

export default theme;
