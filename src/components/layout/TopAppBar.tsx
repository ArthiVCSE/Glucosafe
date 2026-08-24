import React from "react";
import { Link } from "react-router-dom";
import { Activity, Bell, UserCircle } from "lucide-react";

export function TopAppBar() {
  return (
    <header className="w-full bg-[#f6f8fb] h-16 flex items-center justify-between px-6">
      <div className="flex items-center">
        <Link to="/" className="flex items-center">
          <span className="font-bold text-xl text-primary tracking-tight">GlucoSafe</span>
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-primary hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
        </button>
        <button className="flex items-center justify-center w-8 h-8 rounded-full border border-primary text-primary hover:bg-gray-100 transition-colors">
          <UserCircle className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
