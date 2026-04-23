import { Box, Typography, Stack } from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { LineChart } from "@mui/x-charts/LineChart";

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

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  .reports-root {
    padding: 36px 40px;
    font-family: 'Sora', sans-serif;
    color: ${C.textPrimary};
    background: ${C.bg};
    min-height: 100vh;
    animation: fadeUp 0.4s ease forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .page-title {
    font-size: 28px;
    font-weight: 700;
    color: ${C.textPrimary};
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }
  .page-subtitle {
    font-size: 13px;
    color: ${C.textMuted};
    margin-bottom: 28px;
  }

  .section-heading {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${C.accent};
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .section-heading::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${C.border};
  }

  /* Stat chips */
  .stats-row {
    display: flex;
    gap: 14px;
    margin-bottom: 32px;
    flex-wrap: wrap;
  }
  .stat-chip {
    background: ${C.surface};
    border: 1px solid ${C.border};
    border-radius: 12px;
    padding: 16px 22px;
    min-width: 140px;
    position: relative;
    overflow: hidden;
    flex: 1;
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  }
  .stat-chip::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, ${C.accent}, transparent);
  }
  .stat-chip:hover {
    transform: translateY(-2px);
    border-color: ${C.accent};
    box-shadow: 0 6px 24px ${C.accentGlow};
  }
  .stat-chip-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${C.accent};
    margin-bottom: 8px;
  }
  .stat-chip-value {
    font-size: 28px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    color: ${C.textPrimary};
    line-height: 1;
  }
  .stat-chip-delta {
    font-size: 11px;
    color: #3fb950;
    margin-top: 4px;
  }

  /* Chart panels */
  .chart-panel {
    background: ${C.surface};
    border: 1px solid ${C.border};
    border-radius: 14px;
    padding: 24px;
    transition: border-color 0.25s;
    flex: 1;
  }
  .chart-panel:hover { border-color: rgba(56,139,253,0.35); }
  .chart-title {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${C.textMuted};
    margin-bottom: 4px;
  }
  .chart-desc {
    font-size: 12px;
    color: ${C.textMuted};
    margin-bottom: 16px;
    opacity: 0.7;
  }

  /* Summary table */
  .summary-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    font-family: 'Sora', sans-serif;
  }
  .summary-table th {
    padding: 11px 16px;
    text-align: left;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${C.accent};
    border-bottom: 1px solid ${C.border};
    background: rgba(56,139,253,0.05);
  }
  .summary-table td {
    padding: 12px 16px;
    border-bottom: 1px solid rgba(56,139,253,0.07);
    color: ${C.textPrimary};
  }
  .summary-table tr:last-child td { border-bottom: none; }
  .summary-table tbody tr { transition: background 0.15s; }
  .summary-table tbody tr:hover { background: ${C.surfaceHigh}; }
  .trend-up   { color: #3fb950; font-weight: 600; font-family: 'JetBrains Mono', monospace; }
  .trend-down { color: #f85149; font-weight: 600; font-family: 'JetBrains Mono', monospace; }
  .mono { font-family: 'JetBrains Mono', monospace; color: ${C.textMuted}; }
`;

const chartSx = {
  "& .MuiChartsAxis-tickLabel": { fill: C.textMuted, fontFamily: "Sora" },
  "& .MuiChartsAxis-line":      { stroke: C.border },
  "& .MuiChartsAxis-tick":      { stroke: C.border },
  "& .MuiChartsLegend-label":   { fill: C.textMuted, fontFamily: "Sora" },
};


const ReportsPage = () => {
  return (
    <>
      <style>{style}</style>
      <div className="reports-root">

        {/* Title */}
        <p className="page-title">Reports</p>
        <p className="page-subtitle">Quarterly performance breakdown and distribution analysis.</p>

        {/* Charts row 1 */}
        <div className="section-heading">Analytics</div>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>

          {/* Bar chart */}
          <div className="chart-panel" style={{ flex: 2 }}>
            <div className="chart-title">Quarterly Performance</div>
            <div className="chart-desc">Series comparison across all four quarters</div>
            <BarChart
              series={[
                { data: [35, 44, 24, 34], label: "Series 1", color: "#388bfd" },
                { data: [51,  6, 49, 30], label: "Series 2", color: "#f0883e" },
              ]}
              height={260}
              xAxis={[{ data: ["Q1","Q2","Q3","Q4"], scaleType: "band" }]}
              sx={chartSx}
            />
          </div>

          {/* Pie chart */}
          <div className="chart-panel" style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className="chart-title">Distribution</div>
            <div className="chart-desc">Share by series type</div>
            <PieChart
              series={[{
                data: [
                  { id: 0, value: 10, label: "Series A", color: "#388bfd" },
                  { id: 1, value: 15, label: "Series B", color: "#f0883e" },
                  { id: 2, value: 20, label: "Series C", color: "#3fb950" },
                ],
                innerRadius: 40,
                paddingAngle: 3,
                cornerRadius: 4,
              }]}
              width={260}
              height={220}
              sx={{ "& .MuiChartsLegend-label": { fill: C.textMuted, fontFamily: "Sora" } }}
            />
          </div>
        </Stack>

        {/* Stats */}
        <div className="section-heading">Summary</div>
        <div className="stats-row" style={{ marginBottom: 32 }}>
          {[
            { label: "Total Revenue",   value: "273",  delta: "+8.4% vs last year" },
            { label: "Avg per Quarter", value: "68.2", delta: "+2.1% vs last year" },
            { label: "Best Quarter",    value: "Q1",   delta: "86 combined units"  },
            { label: "Series A Share",  value: "22%",  delta: "of total distribution" },
          ].map(s => (
            <div key={s.label} className="stat-chip">
              <div className="stat-chip-label">{s.label}</div>
              <div className="stat-chip-value">{s.value}</div>
              <div className="stat-chip-delta">↑ {s.delta}</div>
            </div>
          ))}
        </div>

        {/* Line chart */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 4 }}>
          <div className="chart-panel" style={{ flex: 1 }}>
            <div className="chart-title">Trend Over Quarters</div>
            <div className="chart-desc">Combined series performance trajectory</div>
            <LineChart
              series={[
                { data: [35, 44, 24, 34], label: "Series 1", color: "#388bfd", area: true },
                { data: [51,  6, 49, 30], label: "Series 2", color: "#f0883e", area: true },
              ]}
              xAxis={[{ data: ["Q1","Q2","Q3","Q4"], scaleType: "band" }]}
              height={220}
              sx={{
                ...chartSx,
                "& .MuiAreaElement-root": { opacity: 0.12 },
              }}
            />
          </div>
        </Stack>

      </div>
    </>
  );
};

export default ReportsPage;