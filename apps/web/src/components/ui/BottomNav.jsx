import { Link, useLocation } from "react-router-dom";

const navItems = [
  {
    label: "Home",
    path: "/user/dashboard",
    isEmergency: false,
  },
  {
    label: "Nearby",
    path: "/user/nearby-mechanics",
    isEmergency: false,
  },
  {
    label: "Help",
    path: "/user/request-help",
    isEmergency: false,
  },
  {
    label: "Profile",
    path: "/user/profile",
    isEmergency: false,
  },
  {
    label: "SOS",
    path: "/user/sos",
    isEmergency: true,
  },
];

export default function BottomNav() {
  const location = useLocation();

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-sarthi-700 bg-sarthi-800/95 px-4 py-3 backdrop-blur-md">
      
      <div className="mx-auto flex max-w-md items-center justify-between gap-2">
        {navItems.map((item) => {
          const active = isActivePath(item.path);

          // SOS Special Styling
          if (item.isEmergency) {
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-label={item.label}
                className={`flex min-w-[64px] flex-col items-center justify-center rounded-2xl px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-red-700 text-white shadow-lg"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          }

          // Standard Nav
          return (
            <Link
              key={item.path}
              to={item.path}
              aria-label={item.label}
              className={`flex min-w-[64px] flex-col items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-sarthi-200 text-sarthi-900 shadow-md"
                  : "text-sarthi-400 hover:bg-sarthi-700 hover:text-sarthi-200"
              }`}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}