import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart2, UtensilsCrossed, AlertTriangle } from "lucide-react";

export function LandingPage() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Hero Section */}
      <section className="flex-1 grid md:grid-cols-2 gap-12 items-center px-4 md:px-12 py-12 md:py-20">
        <div className="space-y-6">
          <span className="inline-block px-4 py-1.5 bg-primary rounded-full text-white text-xs font-semibold tracking-wide">
            Built for Indian Diabetics
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight leading-tight">
            Predict. <span className="text-primary">Prevent.</span><br/>Protect.
          </h1>
          <p className="text-lg text-gray-600 max-w-md leading-relaxed">
            AI-powered Hypoglycemia Prediction engineered specifically for Type 1 Diabetics in India. Move from reactive logging to proactive, life-saving assurance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              to="/dashboard"
              className="flex items-center justify-center bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md w-48"
            >
              Get Started <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              to="/guardian-portal"
              className="flex items-center justify-center bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-all w-48"
            >
              Caregiver<br/>Portal
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-primary/5 rounded-[3rem] transform rotate-3 scale-105"></div>
          <img src="/phone_mockup.jpg" alt="GlucoSafe App" className="relative z-10 w-full object-cover rounded-[3rem] shadow-2xl shadow-primary/20 h-[600px]" />
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="bg-white py-24 px-4 md:px-12 border-t border-gray-100 flex flex-col items-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">The Invisible Burden</h2>
        <p className="text-gray-500 max-w-2xl text-center mb-16">
          Managing Type 1 Diabetes in India presents unique, complex challenges that generic apps fail to address.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full">
          {/* Card 1 */}
          <div className="p-8 bg-[#fdfafb] rounded-[2rem] border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-100 mb-6">
                <BarChart2 className="text-[#e11d48] w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">180+ Daily Decisions</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                Constant cognitive load managing insulin, food, and activity levels, increasing the risk of burnout and fatal errors.
              </p>
            </div>
            <div className="flex items-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-4 shrink-0">
                <AlertTriangle className="text-red-500 w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Hypoglycemia Risk</p>
                <p className="text-[10px] text-gray-500">Current standard relies on delayed reactive alerts.</p>
              </div>
            </div>
          </div>
          
          {/* Card 2 */}
          <div className="p-8 bg-[#fafaf9] rounded-[2rem] border border-gray-100">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-100 mb-6">
              <UtensilsCrossed className="text-primary w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">The Diet Gap</h3>
            <p className="text-gray-600 leading-relaxed">
              Western-centric food databases fail to accurately estimate carbohydrates in complex Indian meals.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
