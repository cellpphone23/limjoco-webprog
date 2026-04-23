import React from "react";
import { useLocation } from "react-router-dom";

import { BarChart } from "@mui/x-charts/BarChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { DataGrid } from "@mui/x-data-grid";

import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// ─── THEME TOKENS (match portfolio dark navy) ─────────────────────────────────
const theme = {
  bg: "#0d1117",
  surface: "#161b22",
  surfaceHover: "#1c2230",
  border: "rgba(56, 139, 253, 0.15)",
  accent: "#388bfd",
  accentGlow: "rgba(56, 139, 253, 0.25)",
  textPrimary: "#e6edf3",
  textSecondary: "#8b949e",
  textMuted: "#484f58",
};

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; }

  .dash-root {
    background: ${theme.bg};
    min-height: 100vh;
    padding: 36px 40px;
    font-family: 'Sora', sans-serif;
    color: ${theme.textPrimary};
    animation: fadeIn 0.5s ease forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Summary Cards */
  .stat-card {
    background: ${theme.surface};
    border: 1px solid ${theme.border};
    border-radius: 14px;
    padding: 22px 28px;
    min-width: 180px;
    position: relative;
    overflow: hidden;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }
  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, ${theme.accent}, transparent);
    border-radius: 14px 14px 0 0;
  }
  .stat-card:hover {
    transform: translateY(-3px);
    border-color: ${theme.accent};
    box-shadow: 0 8px 32px ${theme.accentGlow};
  }
  .stat-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${theme.accent};
    margin-bottom: 8px;
  }
  .stat-value {
    font-size: 38px;
    font-weight: 700;
    color: ${theme.textPrimary};
    font-family: 'JetBrains Mono', monospace;
    line-height: 1;
  }

  /* Section heading */
  .section-heading {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${theme.accent};
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .section-heading::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${theme.border};
  }

  /* Panel (generic dark card) */
  .panel {
    background: ${theme.surface};
    border: 1px solid ${theme.border};
    border-radius: 14px;
    padding: 24px;
    transition: border-color 0.25s;
  }
  .panel:hover { border-color: rgba(56,139,253,0.3); }

  /* DataGrid dark theme */
  .dark-grid .MuiDataGrid-root {
    background: ${theme.surface} !important;
    border: 1px solid ${theme.border} !important;
    border-radius: 12px !important;
    color: ${theme.textPrimary} !important;
    font-family: 'Sora', sans-serif !important;
  }
  .dark-grid .MuiDataGrid-columnHeaders {
    background: rgba(56,139,253,0.08) !important;
    border-bottom: 1px solid ${theme.border} !important;
  }
  .dark-grid .MuiDataGrid-columnHeaderTitle {
    color: ${theme.accent} !important;
    font-weight: 600 !important;
    font-size: 12px !important;
    letter-spacing: 0.06em !important;
  }
  .dark-grid .MuiDataGrid-cell {
    border-bottom: 1px solid rgba(56,139,253,0.07) !important;
    color: ${theme.textPrimary} !important;
  }
  .dark-grid .MuiDataGrid-row:hover {
    background: ${theme.surfaceHover} !important;
  }
  .dark-grid .MuiCheckbox-root { color: ${theme.accent} !important; }
  .dark-grid .MuiDataGrid-footerContainer {
    background: ${theme.surface} !important;
    border-top: 1px solid ${theme.border} !important;
    color: ${theme.textSecondary} !important;
  }
  .dark-grid .MuiTablePagination-root { color: ${theme.textSecondary} !important; }
  .dark-grid .MuiIconButton-root { color: ${theme.textSecondary} !important; }
  .dark-grid .MuiDataGrid-sortIcon { color: ${theme.accent} !important; }

  /* Map */
  .map-wrapper {
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid ${theme.border};
    box-shadow: 0 4px 24px rgba(0,0,0,0.4);
  }

  /* Page title */
  .page-title {
    font-size: 28px;
    font-weight: 700;
    color: ${theme.textPrimary};
    margin-bottom: 4px;
    letter-spacing: -0.5px;
  }
  .page-subtitle {
    font-size: 13px;
    color: ${theme.textSecondary};
    margin-bottom: 36px;
  }
`;

// ─── TABLE CONFIG ───────────────────────────────────────────────────────────────
const columns = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "firstName", headerName: "First name", width: 140, editable: true },
  { field: "lastName",  headerName: "Last name",  width: 140, editable: true },
  { field: "age", headerName: "Age", type: "number", width: 90, editable: true },
  {
    field: "fullName",
    headerName: "Full name",
    width: 180,
    sortable: false,
    valueGetter: (value, row) => `${row.firstName || ""} ${row.lastName || ""}`,
  },
];

const rows = [
  { id: 1, lastName: "Snow",       firstName: "Jon",      age: 14  },
  { id: 2, lastName: "Lannister",  firstName: "Cersei",   age: 31  },
  { id: 3, lastName: "Lannister",  firstName: "Jaime",    age: 31  },
  { id: 4, lastName: "Stark",      firstName: "Arya",     age: 11  },
  { id: 5, lastName: "Targaryen",  firstName: "Daenerys", age: null },
  { id: 6, lastName: "Melisandre", firstName: null,       age: 150 },
  { id: 7, lastName: "Clifford",   firstName: "Ferrara",  age: 44  },
  { id: 8, lastName: "Frances",    firstName: "Rossini",  age: 36  },
  { id: 9, lastName: "Roxie",      firstName: "Harvey",   age: 65  },
];

const avgAge = (
  rows.reduce((s, r) => s + (r.age || 0), 0) /
  rows.filter((r) => r.age != null).length
).toFixed(1);

// ─── COMPONENT ─────────────────────────────────────────────────────────────────
function DashboardPage() {
  const location = useLocation();

  return (
    <>
      <style>{globalStyle}</style>

      <div className="dash-root">

        {/* ── PAGE TITLE ── */}
        <p className="page-title">Dashboard</p>
        <p className="page-subtitle">Welcome back, John Lorenzo — here's your overview.</p>

        {/* ── SUMMARY CARDS ── */}
        <div className="section-heading">Overview</div>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 5 }}>
          {[
            { label: "Total Users",  value: rows.length },
            { label: "Average Age",  value: avgAge },
            { label: "Active Today", value: 6 },
            { label: "New This Week",value: 3 },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          ))}
        </Stack>

        {/* ── CHARTS ── */}
        <div className="section-heading">Analytics</div>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 5 }}>

          {/* Bar chart */}
          <div className="panel" style={{ flex: 2 }}>
            <Typography
              sx={{ fontSize: 12, fontWeight: 600, color: theme.textSecondary,
                    letterSpacing: "0.08em", mb: 1, fontFamily: "Sora" }}
            >
              QUARTERLY PERFORMANCE
            </Typography>
            <BarChart
              series={[
                { data: [35, 44, 24, 34], label: "Series 1", color: "#388bfd" },
                { data: [51,  6, 49, 30], label: "Series 2", color: "#f0883e" },
              ]}
              height={240}
              xAxis={[{ data: ["Q1","Q2","Q3","Q4"], scaleType: "band" }]}
              sx={{
                "& .MuiChartsAxis-tickLabel": { fill: theme.textSecondary, fontFamily: "Sora" },
                "& .MuiChartsAxis-line":      { stroke: theme.border },
                "& .MuiChartsAxis-tick":      { stroke: theme.border },
                "& .MuiChartsLegend-label":   { fill: theme.textSecondary, fontFamily: "Sora" },
              }}
            />
          </div>

          {/* Pie chart */}
          <div className="panel" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography
              sx={{ fontSize: 12, fontWeight: 600, color: theme.textSecondary,
                    letterSpacing: "0.08em", mb: 1, fontFamily: "Sora" }}
            >
              DISTRIBUTION
            </Typography>
            <PieChart
              series={[{
                data: [
                  { id: 0, value: 10, label: "Series A", color: "#388bfd" },
                  { id: 1, value: 15, label: "Series B", color: "#f0883e" },
                  { id: 2, value: 20, label: "Series C", color: "#3fb950" },
                ],
                innerRadius: 35,
                paddingAngle: 3,
                cornerRadius: 4,
              }]}
              width={240}
              height={200}
              sx={{
                "& .MuiChartsLegend-label": { fill: theme.textSecondary, fontFamily: "Sora" },
              }}
            />
          </div>
        </Stack>

        {/* ── TABLE ── */}
        <div className="section-heading">Users Overview</div>
        <div className="dark-grid" style={{ marginBottom: 48 }}>
          <Box sx={{ height: 400, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
              pageSizeOptions={[5]}
              checkboxSelection
              disableRowSelectionOnClick
              sx={{
                border: "none",
                "& .MuiDataGrid-virtualScroller": { background: theme.surface },
              }}
            />
          </Box>
        </div>

        {/* ── MAP ── */}
        <div className="section-heading">Location Map</div>
        <div className="map-wrapper" style={{ height: 460 }}>
          <MapContainer
            center={[14.604253, 120.994314]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            />
            <Marker position={[14.604253, 120.994314]}>
              <Popup>
                <strong>National University – Manila</strong><br />
                551 F. Jhocson St, Sampaloc, Manila
              </Popup>
            </Marker>
          </MapContainer>
        </div>

      </div>
    </>
  );
}

export default DashboardPage;
