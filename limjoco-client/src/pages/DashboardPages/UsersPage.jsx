import { useState } from 'react';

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

const roleConfig = {
  Admin:  { bg: "rgba(248,81,73,0.12)",  color: "#f85149", border: "rgba(248,81,73,0.3)"  },
  Editor: { bg: "rgba(210,153,34,0.12)", color: "#d2a420", border: "rgba(210,153,34,0.3)" },
  User:   { bg: "rgba(56,139,253,0.12)", color: "#388bfd", border: "rgba(56,139,253,0.3)" },
};

const roles = ['Admin', 'User', 'Editor'];

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  .users-root {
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

  /* Stats row */
  .stats-row {
    display: flex;
    gap: 14px;
    margin-bottom: 28px;
    flex-wrap: wrap;
  }
  .stat-chip {
    background: ${C.surface};
    border: 1px solid ${C.border};
    border-radius: 10px;
    padding: 14px 20px;
    min-width: 130px;
    position: relative;
    overflow: hidden;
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
    margin-bottom: 6px;
  }
  .stat-chip-value {
    font-size: 26px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    color: ${C.textPrimary};
    line-height: 1;
  }

  /* Table panel */
  .table-panel {
    background: ${C.surface};
    border: 1px solid ${C.border};
    border-radius: 14px;
    overflow: hidden;
  }

  /* Toolbar */
  .table-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid ${C.border};
    gap: 12px;
    flex-wrap: wrap;
  }
  .toolbar-left {
    font-size: 13px;
    font-weight: 600;
    color: ${C.textPrimary};
  }
  .toolbar-right {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  /* Filter chips */
  .filter-chip {
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    cursor: pointer;
    border: 1px solid ${C.border};
    background: transparent;
    color: ${C.textMuted};
    font-family: 'Sora', sans-serif;
    transition: all 0.2s;
  }
  .filter-chip:hover, .filter-chip.active {
    background: ${C.accentGlow};
    border-color: ${C.accent};
    color: ${C.accent};
  }

  /* Table scroll */
  .table-scroll {
    max-height: 520px;
    overflow-y: auto;
  }
  .table-scroll::-webkit-scrollbar { width: 5px; }
  .table-scroll::-webkit-scrollbar-track { background: transparent; }
  .table-scroll::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
  .table-scroll::-webkit-scrollbar-thumb:hover { background: ${C.accent}; }

  /* Table */
  .users-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  .users-table thead tr {
    background: rgba(56,139,253,0.06);
    position: sticky;
    top: 0;
    z-index: 1;
  }
  .users-table th {
    padding: 12px 20px;
    text-align: left;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${C.accent};
    border-bottom: 1px solid ${C.border};
    white-space: nowrap;
    background: ${C.surface};
  }
  .users-table td {
    padding: 13px 20px;
    border-bottom: 1px solid rgba(56,139,253,0.07);
    color: ${C.textPrimary};
    vertical-align: middle;
  }
  .users-table tbody tr {
    transition: background 0.15s;
  }
  .users-table tbody tr:hover {
    background: ${C.surfaceHigh};
  }
  .users-table tbody tr:last-child td {
    border-bottom: none;
  }

  /* ID cell */
  .cell-id {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: ${C.textMuted};
  }

  /* Avatar */
  .avatar {
    width: 30px; height: 30px;
    border-radius: 50%;
    background: linear-gradient(135deg, ${C.accent}, #1a56c4);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 700;
    color: #fff;
    margin-right: 10px;
    flex-shrink: 0;
    box-shadow: 0 0 8px ${C.accentGlow};
  }
  .name-cell {
    display: flex;
    align-items: center;
  }

  /* Role badge */
  .role-badge {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    border: 1px solid;
  }
`;

const roles_list = ['All', 'Admin', 'User', 'Editor'];

const UsersPage = () => {
  const [filter, setFilter] = useState('All');

  const [users] = useState(
    Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: roles[i % roles.length],
    }))
  );

  const filtered = filter === 'All' ? users : users.filter(u => u.role === filter);

  const counts = {
    All:    users.length,
    Admin:  users.filter(u => u.role === 'Admin').length,
    User:   users.filter(u => u.role === 'User').length,
    Editor: users.filter(u => u.role === 'Editor').length,
  };

  return (
    <>
      <style>{style}</style>
      <div className="users-root">

        <p className="page-title">Users</p>
        <p className="page-subtitle">Manage and monitor all registered accounts.</p>

        {/* Stats */}
        <div className="section-heading">Overview</div>
        <div className="stats-row">
          {[
            { label: "Total Users",  value: counts.All    },
            { label: "Admins",       value: counts.Admin  },
            { label: "Editors",      value: counts.Editor },
            { label: "Users",        value: counts.User   },
          ].map(s => (
            <div key={s.label} className="stat-chip">
              <div className="stat-chip-label">{s.label}</div>
              <div className="stat-chip-value">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="section-heading">All Accounts</div>
        <div className="table-panel">

          {/* Toolbar */}
          <div className="table-toolbar">
            <span className="toolbar-left">
              Showing {filtered.length} of {users.length} users
            </span>
            <div className="toolbar-right">
              {roles_list.map(r => (
                <button
                  key={r}
                  className={`filter-chip${filter === r ? ' active' : ''}`}
                  onClick={() => setFilter(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable table */}
          <div className="table-scroll">
            <table className="users-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(user => {
                  const rc = roleConfig[user.role];
                  const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2);
                  return (
                    <tr key={user.id}>
                      <td className="cell-id">{String(user.id).padStart(2, '0')}</td>
                      <td>
                        <div className="name-cell">
                          <div className="avatar">{initials}</div>
                          {user.name}
                        </div>
                      </td>
                      <td style={{ color: C.textMuted }}>{user.email}</td>
                      <td>
                        <span
                          className="role-badge"
                          style={{ background: rc.bg, color: rc.color, borderColor: rc.border }}
                        >
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </>
  );
};

export default UsersPage;