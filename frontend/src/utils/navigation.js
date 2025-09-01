import { 
  LayoutDashboard, 
  Package, 
  Boxes, 
  Users 
} from "lucide-react";

export const getNavigationItems = (role) => {
  const baseItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      accessible: true
    },
    {
      path: "/products",
      label: "Products",
      icon: Package,
      accessible: true
    }
  ];

  const roleBasedItems = [
    {
      path: "/inventory",
      label: "Inventory",
      icon: Boxes,
      accessible: role === "admin" || role === "staff"
    },
    {
      path: "/users",
      label: "Users",
      icon: Users,
      accessible: role === "admin"
    }
  ];

  return [...baseItems, ...roleBasedItems].filter(item => item.accessible);
};