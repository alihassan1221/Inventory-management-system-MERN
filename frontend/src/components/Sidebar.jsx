import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Boxes,
  Users,
  ShoppingCart,
  User,
  Settings,
  BarChart3,
} from "lucide-react";

export default function Sidebar({ role }) {
  const linkClasses =
    "flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800";

  const activeClasses =
    "bg-blue-600 text-white dark:bg-blue-500 shadow-md font-semibold";

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 shadow-lg flex flex-col">
      <nav className="flex-1 p-4 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkClasses} ${isActive ? activeClasses : ""}`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        {/* Admin & Staff Navigation */}
        {(role === "admin" || role === "staff") && (
          <>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeClasses : ""}`
              }
            >
              <Package size={20} />
              Products
            </NavLink>
            <NavLink
              to="/inventory"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeClasses : ""}`
              }
            >
              <Boxes size={20} />
              Inventory
            </NavLink>
          </>
        )}

        {(role === "client") && (
          <NavLink
              to="/client-products"
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeClasses : ""}`
              }
            >
              <Package size={20} />
              Products
            </NavLink>
        )}
        {/* {role === "admin" && (
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : ""}`
            }
          >
            <BarChart3 size={20} />
            Reports
          </NavLink>
        )} */}

        {/* Client Navigation */}
        {role === "client" && (
          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : ""}`
            }
          >
            <ShoppingCart size={20} />
            My Orders
          </NavLink>
        )}

        {/* Admin Only Navigation */}
        {role === "admin" && (
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : ""}`
            }
          >
            <Users size={20} />
            Users
          </NavLink>
        )}

        {/* //Shared Navigation
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `${linkClasses} ${isActive ? activeClasses : ""}`
          }
        >
          <User size={20} />
          Profile
        </NavLink> */}

        {/*  // Admin Only Settings
        {role === "admin" && (
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : ""}`
            }
          >
            <Settings size={20} />
            Settings
          </NavLink>
        )} */}
      </nav> 

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
        © 2025 Trackora • {role}
      </div>
    </aside>
  );
}
