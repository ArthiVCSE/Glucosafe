import React from "react";
import { cn } from "../../lib/utils";

interface DataCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function DataCard({ title, children, className, onClick }: DataCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-lg shadow-sm border border-gray-100 p-4 transition-all duration-200",
        onClick && "cursor-pointer hover:shadow-md hover:border-primary/20",
        className
      )}
    >
      {title && (
        <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
