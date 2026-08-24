import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Activity, LayoutDashboard, Utensils, Users } from "lucide-react";
import { cn } from "../../lib/utils";

const NAV_ITEMS = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Food Scan", path: "/food-recognition", icon: Utensils },
  { name: "Guardian", path: "/guardian-portal", icon: Users },
];

export function BottomNavBar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16 md:hidden z-50">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = currentPath === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full text-xs transition-colors",
              isActive ? "text-primary" : "text-gray-500 hover:text-gray-900"
            )}
          >
            <Icon className={cn("w-5 h-5 mb-1", isActive && "fill-primary/10")} />
            <span className="font-medium">{item.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
