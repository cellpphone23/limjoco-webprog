import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";

import { styled, useTheme, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Button from "@mui/material/Button";

import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import SearchIcon from "@mui/icons-material/Search";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";

// ─── THEME TOKENS ───────────────────────────────────────────────────────────────
const C = {
  bg:          "#0d1117",
  surface:     "#161b22",
  surfaceHigh: "#1c2230",
  border:      "rgba(56, 139, 253, 0.15)",
  accent:      "#388bfd",
  accentGlow:  "rgba(56, 139, 253, 0.18)",
  textPrimary: "#e6edf3",
  textMuted:   "#8b949e",
};

const drawerWidth = 240;

// ─── NAV ITEMS ──────────────────────────────────────────────────────────────────
const dashboardNavItems = [
  { label: "Dashboard", title: "Dashboard", to: "/dashboard",         icon: DashboardIcon  },
  { label: "Reports",   title: "Reports",   to: "/dashboard/reports", icon: AssessmentIcon },
  { label: "Users",     title: "Users",     to: "/dashboard/users",   icon: PeopleIcon     },
];

// ─── GLOBAL STYLE INJECTION ─────────────────────────────────────────────────────
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&display=swap');

  body, #root {
    background: ${C.bg} !important;
    font-family: 'Sora', sans-serif !important;
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${C.bg}; }
  ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: ${C.accent}; }
`;

// ─── DRAWER MIXINS ───────────────────────────────────────────────────────────────
const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
  background: C.surface,
  borderRight: `1px solid ${C.border}`,
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  background: C.surface,
  borderRight: `1px solid ${C.border}`,
});

// ─── STYLED COMPONENTS ───────────────────────────────────────────────────────────
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  background: C.surface,
  borderBottom: `1px solid ${C.border}`,
  boxShadow: "none",
  backdropFilter: "blur(12px)",
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  "& .MuiDrawer-paper": {
    ...(open ? openedMixin(theme) : closedMixin(theme)),
  },
  ...(open && { ...openedMixin(theme) }),
  ...(!open && { ...closedMixin(theme) }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  borderBottom: `1px solid ${C.border}`,
}));

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 8,
  backgroundColor: C.surfaceHigh,
  border: `1px solid ${C.border}`,
  marginRight: theme.spacing(2),
  display: "flex",
  alignItems: "center",
  transition: "border-color 0.2s",
  "&:focus-within": {
    borderColor: C.accent,
    boxShadow: `0 0 0 3px ${C.accentGlow}`,
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  position: "absolute",
  padding: theme.spacing(0, 2),
  height: "100%",
  display: "flex",
  alignItems: "center",
  color: C.textMuted,
  pointerEvents: "none",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: C.textPrimary,
  fontFamily: "Sora, sans-serif",
  fontSize: 14,
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  paddingRight: theme.spacing(1.5),
  "& input::placeholder": { color: C.textMuted, opacity: 1 },
}));

// ─── PAGE TITLE ──────────────────────────────────────────────────────────────────
const getPageTitle = (pathname) =>
  dashboardNavItems.find((item) => item.to === pathname)?.title || "Dashboard";

// ─── LOGO MARK ───────────────────────────────────────────────────────────────────
const LogoMark = () => (
  <div style={{
    width: 32, height: 32,
    background: `linear-gradient(135deg, ${C.accent}, #1a56c4)`,
    borderRadius: 8,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "Sora, sans-serif",
    fontWeight: 700, fontSize: 16,
    color: "#fff",
    marginRight: 12,
    flexShrink: 0,
    boxShadow: `0 0 12px ${C.accentGlow}`,
  }}>
    L
  </div>
);

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────────
const DashLayout = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);
  const navigate = useNavigate();

  const handleDrawerOpen  = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);
  const handleLogout      = () => navigate("/");

  return (
    <Box sx={{ display: "flex", background: C.bg, minHeight: "100vh" }}>
      <style>{globalStyle}</style>
      <CssBaseline />

      {/* ── APP BAR ── */}
      <AppBar position="fixed">
        <Toolbar sx={{ gap: 1 }}>

          {/* Hamburger */}
          <IconButton
            onClick={open ? handleDrawerClose : handleDrawerOpen}
            edge="start"
            sx={{
              color: C.textMuted,
              marginRight: 2,
              "&:hover": { color: C.accent, background: C.accentGlow },
            }}
          >
            {open ? <MenuOpenIcon /> : <MenuIcon />}
          </IconButton>

          {/* Logo + Title */}
          <LogoMark />
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontFamily: "Sora, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              color: C.textPrimary,
              letterSpacing: "-0.3px",
            }}
          >
            {pageTitle}
          </Typography>

          {/* Search */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon sx={{ fontSize: 18 }} />
            </SearchIconWrapper>
            <StyledInputBase placeholder="Search…" inputProps={{ "aria-label": "search" }} />
          </Search>

          {/* Logout */}
          <Button
            onClick={handleLogout}
            sx={{
              color: C.textMuted,
              border: `1px solid ${C.border}`,
              borderRadius: "8px",
              fontFamily: "Sora, sans-serif",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: "0.08em",
              px: 2,
              textTransform: "uppercase",
              transition: "all 0.2s",
              "&:hover": {
                color: C.accent,
                borderColor: C.accent,
                background: C.accentGlow,
              },
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* ── DRAWER ── */}
      <Drawer variant="permanent" open={open}>

        {/* Drawer header / close button */}
        <DrawerHeader>
          {open && (
            <Typography sx={{
              flex: 1, pl: 1,
              fontFamily: "Sora, sans-serif",
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.1em",
              color: C.accent,
              textTransform: "uppercase",
            }}>
              Navigation
            </Typography>
          )}
          <IconButton
            onClick={handleDrawerClose}
            sx={{ color: C.textMuted, "&:hover": { color: C.accent } }}
          >
            {theme.direction === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </DrawerHeader>

        {/* Nav Items */}
        <List sx={{ px: 1, pt: 1 }}>
          {dashboardNavItems.map(({ label, to, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <ListItem key={to} disablePadding sx={{ display: "block", mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  to={to}
                  sx={{
                    minHeight: 44,
                    borderRadius: "10px",
                    px: 2,
                    justifyContent: open ? "initial" : "center",
                    background:    isActive ? C.accentGlow : "transparent",
                    border:        isActive ? `1px solid ${C.border}` : "1px solid transparent",
                    transition: "all 0.2s",
                    "&:hover": {
                      background: C.accentGlow,
                      border: `1px solid ${C.border}`,
                    },
                  }}
                >
                  <ListItemIcon sx={{
                    minWidth: 0,
                    mr: open ? 2 : "auto",
                    justifyContent: "center",
                    color: isActive ? C.accent : C.textMuted,
                    transition: "color 0.2s",
                  }}>
                    <Icon sx={{ fontSize: 20 }} />
                  </ListItemIcon>

                  <ListItemText
                    primary={label}
                    sx={{
                      opacity: open ? 1 : 0,
                      "& .MuiTypography-root": {
                        fontFamily: "Sora, sans-serif",
                        fontWeight: isActive ? 600 : 400,
                        fontSize: 14,
                        color: isActive ? C.textPrimary : C.textMuted,
                      },
                    }}
                  />

                  {/* Active indicator dot */}
                  {isActive && open && (
                    <div style={{
                      width: 6, height: 6,
                      borderRadius: "50%",
                      background: C.accent,
                      boxShadow: `0 0 6px ${C.accent}`,
                      flexShrink: 0,
                    }} />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        {/* Bottom brand tag */}
        {open && (
          <Box sx={{
            mt: "auto",
            px: 2, py: 2,
            borderTop: `1px solid ${C.border}`,
          }}>
            <Typography sx={{
              fontFamily: "Sora, sans-serif",
              fontSize: 11,
              color: C.textMuted,
              letterSpacing: "0.08em",
            }}>
              John Lorenzo C. Limjoco
            </Typography>
            <Typography sx={{
              fontFamily: "Sora, sans-serif",
              fontSize: 10,
              color: C.accent,
              letterSpacing: "0.06em",
            }}>
              REACT.JS DEVELOPER
            </Typography>
          </Box>
        )}
      </Drawer>

      {/* ── MAIN CONTENT ── */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          background: C.bg,
          minHeight: "100vh",
        }}
      >
        <DrawerHeader />
        <Outlet />
      </Box>
    </Box>
  );
};

export default DashLayout;