import React from "react";
import { Outlet } from "react-router-dom";
import { TopAppBar } from "./TopAppBar";
import { BottomNavBar } from "./BottomNavBar";
import { SideNav } from "./SideNav";

export function MainLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Global Top Bar */}
      <TopAppBar />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Desktop Side Nav */}
        <SideNav />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 pb-20 md:pb-8 bg-[#f5f7f9]">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <BottomNavBar />
    </div>
  );
}
