import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  ['Mechanics', '/mechanics'],
  ['Fraud', '/fraud'],
  ['Commissions', '/commissions'],
  ['Support', '/support'],
  ['Analytics', '/analytics']
];

export function AdminShell() {
  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <h1>Sarthi Admin</h1>
        <nav>
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

