import { Link, useLocation } from "react-router-dom";

const navItems = [
  {
    label: "Dashboard",
    path: "/mechanic/dashboard",
  },
  {
    label: "Jobs",
    path: "/mechanic/jobs",
  },
  {
    label: "Earnings",
    path: "/mechanic/earnings",
  },
  {
    label: "Profile",
    path: "/mechanic/profile",
  },
];

export default function MechanicBottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-sarthi-700 bg-sarthi-800/95 px-4 py-3 backdrop-blur-md">
      
      <div className="mx-auto flex max-w-md items-center justify-between gap-2">
        {navItems.map((item) => {
          const active =
            location.pathname ===
            item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex min-w-[64px] flex-col items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-sarthi-200 text-sarthi-900 shadow-md"
                  : "text-sarthi-400 hover:bg-sarthi-700 hover:text-sarthi-200"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}