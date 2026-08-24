import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, LayoutDashboard, Utensils, Users, HelpCircle, Activity } from "lucide-react";
import { cn } from "../../lib/utils";

const NAV_ITEMS = [
  { name: "Home", path: "/dashboard", icon: Home },
  { name: "Guardian Mode", path: "/guardian-portal", icon: Users },
  { name: "Glucose Trends", path: "#", icon: Activity },
  { name: "Meal Database", path: "/food-recognition", icon: Utensils },
  { name: "Support", path: "#", icon: HelpCircle },
];

export function SideNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <aside className="hidden md:flex flex-col w-64 bg-[#fafafa] border-r border-gray-200 h-[calc(100vh-4rem)] sticky top-0 z-40 p-4">
      {/* Brand Header */}
      <div className="flex items-center space-x-3 mb-8 pt-2 px-2">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-primary tracking-tight leading-tight">GlucoSafe AI</h2>
          <p className="text-[10px] text-gray-500 font-medium">Vigilant Health Monitoring</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center px-4 py-3 text-sm font-medium rounded-full transition-colors",
                isActive 
                  ? "bg-primary text-white shadow-md" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <Icon className={cn("w-5 h-5 mr-3 shrink-0", isActive ? "text-white" : "text-gray-500")} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
